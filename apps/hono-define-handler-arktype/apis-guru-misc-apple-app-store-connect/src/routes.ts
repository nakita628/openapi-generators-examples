import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const KidsAgeBandSchema = type("'FIVE_AND_UNDER' | 'SIX_TO_EIGHT' | 'NINE_TO_ELEVEN'")

export type KidsAgeBand = typeof KidsAgeBandSchema.infer

export const ResourceLinksSchema = type({ self: 'string' })

export type ResourceLinks = typeof ResourceLinksSchema.infer

export const AgeRatingDeclarationSchema = type({
  'attributes?': type({
    'alcoholTobaccoOrDrugUseOrReferences?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
    'contests?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
    'gambling?': 'boolean',
    'gamblingAndContests?': 'boolean',
    'gamblingSimulated?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
    'horrorOrFearThemes?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
    'kidsAgeBand?': KidsAgeBandSchema,
    'matureOrSuggestiveThemes?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
    'medicalOrTreatmentInformation?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
    'profanityOrCrudeHumor?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
    'seventeenPlus?': 'boolean',
    'sexualContentGraphicAndNudity?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
    'sexualContentOrNudity?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
    'unrestrictedWebAccess?': 'boolean',
    'violenceCartoonOrFantasy?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
    'violenceRealistic?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
    'violenceRealisticProlongedGraphicOrSadistic?':
      "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
  }),
  id: 'string',
  links: ResourceLinksSchema,
  type: "'ageRatingDeclarations'",
})

export type AgeRatingDeclaration = typeof AgeRatingDeclarationSchema.infer

export const DocumentLinksSchema = type({ self: 'string' })

export type DocumentLinks = typeof DocumentLinksSchema.infer

export const AgeRatingDeclarationResponseSchema = type({
  data: AgeRatingDeclarationSchema,
  links: DocumentLinksSchema,
})

export type AgeRatingDeclarationResponse = typeof AgeRatingDeclarationResponseSchema.infer

export const AgeRatingDeclarationUpdateRequestSchema = type({
  data: type({
    'attributes?': type({
      'alcoholTobaccoOrDrugUseOrReferences?':
        "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
      'contests?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
      'gambling?': 'boolean',
      'gamblingAndContests?': 'boolean',
      'gamblingSimulated?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
      'horrorOrFearThemes?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
      'kidsAgeBand?': KidsAgeBandSchema,
      'matureOrSuggestiveThemes?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
      'medicalOrTreatmentInformation?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
      'profanityOrCrudeHumor?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
      'seventeenPlus?': 'boolean',
      'sexualContentGraphicAndNudity?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
      'sexualContentOrNudity?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
      'unrestrictedWebAccess?': 'boolean',
      'violenceCartoonOrFantasy?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
      'violenceRealistic?': "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
      'violenceRealisticProlongedGraphicOrSadistic?':
        "'NONE' | 'INFREQUENT_OR_MILD' | 'FREQUENT_OR_INTENSE'",
    }),
    id: 'string',
    type: "'ageRatingDeclarations'",
  }),
})

export type AgeRatingDeclarationUpdateRequest = typeof AgeRatingDeclarationUpdateRequestSchema.infer

export const PagingInformationSchema = type({
  paging: type({ limit: 'number.integer', total: 'number.integer' }),
})

export type PagingInformation = typeof PagingInformationSchema.infer

export const AppSchema = type({
  'attributes?': type({
    'availableInNewTerritories?': 'boolean',
    'bundleId?': 'string',
    'contentRightsDeclaration?': "'DOES_NOT_USE_THIRD_PARTY_CONTENT' | 'USES_THIRD_PARTY_CONTENT'",
    'isOrEverWasMadeForKids?': 'boolean',
    'name?': 'string',
    'primaryLocale?': 'string',
    'sku?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'appInfos?': type({
      'data?': type(type({ id: 'string', type: "'appInfos'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'appStoreVersions?': type({
      'data?': type(type({ id: 'string', type: "'appStoreVersions'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'availableTerritories?': type({
      'data?': type(type({ id: 'string', type: "'territories'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'betaAppLocalizations?': type({
      'data?': type(type({ id: 'string', type: "'betaAppLocalizations'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'betaAppReviewDetail?': type({
      'data?': type({ id: 'string', type: "'betaAppReviewDetails'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'betaGroups?': type({
      'data?': type(type({ id: 'string', type: "'betaGroups'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'betaLicenseAgreement?': type({
      'data?': type({ id: 'string', type: "'betaLicenseAgreements'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'builds?': type({
      'data?': type(type({ id: 'string', type: "'builds'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'endUserLicenseAgreement?': type({
      'data?': type({ id: 'string', type: "'endUserLicenseAgreements'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'gameCenterEnabledVersions?': type({
      'data?': type(type({ id: 'string', type: "'gameCenterEnabledVersions'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'inAppPurchases?': type({
      'data?': type(type({ id: 'string', type: "'inAppPurchases'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'preOrder?': type({
      'data?': type({ id: 'string', type: "'appPreOrders'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'preReleaseVersions?': type({
      'data?': type(type({ id: 'string', type: "'preReleaseVersions'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'prices?': type({
      'data?': type(type({ id: 'string', type: "'appPrices'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
  }),
  type: "'apps'",
})

export type App = typeof AppSchema.infer

export const AppBetaTestersLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
})

export type AppBetaTestersLinkagesRequest = typeof AppBetaTestersLinkagesRequestSchema.infer

export const PlatformSchema = type("'IOS' | 'MAC_OS' | 'TV_OS'")

export type Platform = typeof PlatformSchema.infer

export const AppCategorySchema = type({
  'attributes?': type({ 'platforms?': type(PlatformSchema).array() }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'parent?': type({
      'data?': type({ id: 'string', type: "'appCategories'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'subcategories?': type({
      'data?': type(type({ id: 'string', type: "'appCategories'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
  }),
  type: "'appCategories'",
})

export type AppCategory = typeof AppCategorySchema.infer

export const PagedDocumentLinksSchema = type({
  'first?': 'string',
  'next?': 'string',
  self: 'string',
})

export type PagedDocumentLinks = typeof PagedDocumentLinksSchema.infer

export const AppCategoriesResponseSchema = type({
  data: type(AppCategorySchema).array(),
  'included?': type(type(AppCategorySchema).or(AppCategorySchema)).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppCategoriesResponse = typeof AppCategoriesResponseSchema.infer

export const AppCategoryResponseSchema = type({
  data: AppCategorySchema,
  'included?': type(type(AppCategorySchema).or(AppCategorySchema)).array(),
  links: DocumentLinksSchema,
})

export type AppCategoryResponse = typeof AppCategoryResponseSchema.infer

export const AppEncryptionDeclarationStateSchema = type(
  "'IN_REVIEW' | 'APPROVED' | 'REJECTED' | 'INVALID' | 'EXPIRED'",
)

export type AppEncryptionDeclarationState = typeof AppEncryptionDeclarationStateSchema.infer

export const AppEncryptionDeclarationSchema = type({
  'attributes?': type({
    'appEncryptionDeclarationState?': AppEncryptionDeclarationStateSchema,
    'availableOnFrenchStore?': 'boolean',
    'codeValue?': 'string',
    'containsProprietaryCryptography?': 'boolean',
    'containsThirdPartyCryptography?': 'boolean',
    'documentName?': 'string',
    'documentType?': 'string',
    'documentUrl?': 'string',
    'exempt?': 'boolean',
    'platform?': PlatformSchema,
    'uploadedDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'usesEncryption?': 'boolean',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'app?': type({
      'data?': type({ id: 'string', type: "'apps'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appEncryptionDeclarations'",
})

export type AppEncryptionDeclaration = typeof AppEncryptionDeclarationSchema.infer

export const AppEncryptionDeclarationBuildsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'builds'" })).array(),
})

export type AppEncryptionDeclarationBuildsLinkagesRequest =
  typeof AppEncryptionDeclarationBuildsLinkagesRequestSchema.infer

export const AppEncryptionDeclarationResponseSchema = type({
  data: AppEncryptionDeclarationSchema,
  'included?': type(AppSchema).array(),
  links: DocumentLinksSchema,
})

export type AppEncryptionDeclarationResponse = typeof AppEncryptionDeclarationResponseSchema.infer

export const AppEncryptionDeclarationsResponseSchema = type({
  data: type(AppEncryptionDeclarationSchema).array(),
  'included?': type(AppSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppEncryptionDeclarationsResponse = typeof AppEncryptionDeclarationsResponseSchema.infer

export const AppStoreAgeRatingSchema = type(
  "'FOUR_PLUS' | 'NINE_PLUS' | 'TWELVE_PLUS' | 'SEVENTEEN_PLUS'",
)

export type AppStoreAgeRating = typeof AppStoreAgeRatingSchema.infer

export const AppStoreVersionStateSchema = type.enumerated(
  'DEVELOPER_REMOVED_FROM_SALE',
  'DEVELOPER_REJECTED',
  'IN_REVIEW',
  'INVALID_BINARY',
  'METADATA_REJECTED',
  'PENDING_APPLE_RELEASE',
  'PENDING_CONTRACT',
  'PENDING_DEVELOPER_RELEASE',
  'PREPARE_FOR_SUBMISSION',
  'PREORDER_READY_FOR_SALE',
  'PROCESSING_FOR_APP_STORE',
  'READY_FOR_SALE',
  'REJECTED',
  'REMOVED_FROM_SALE',
  'WAITING_FOR_EXPORT_COMPLIANCE',
  'WAITING_FOR_REVIEW',
  'REPLACED_WITH_NEW_VERSION',
)

export type AppStoreVersionState = typeof AppStoreVersionStateSchema.infer

export const BrazilAgeRatingSchema = type(
  "'L' | 'TEN' | 'TWELVE' | 'FOURTEEN' | 'SIXTEEN' | 'EIGHTEEN'",
)

export type BrazilAgeRating = typeof BrazilAgeRatingSchema.infer

export const AppInfoSchema = type({
  'attributes?': type({
    'appStoreAgeRating?': AppStoreAgeRatingSchema,
    'appStoreState?': AppStoreVersionStateSchema,
    'brazilAgeRating?': BrazilAgeRatingSchema,
    'kidsAgeBand?': KidsAgeBandSchema,
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'ageRatingDeclaration?': type({
      'data?': type({ id: 'string', type: "'ageRatingDeclarations'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'app?': type({
      'data?': type({ id: 'string', type: "'apps'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'appInfoLocalizations?': type({
      'data?': type(type({ id: 'string', type: "'appInfoLocalizations'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'primaryCategory?': type({
      'data?': type({ id: 'string', type: "'appCategories'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'primarySubcategoryOne?': type({
      'data?': type({ id: 'string', type: "'appCategories'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'primarySubcategoryTwo?': type({
      'data?': type({ id: 'string', type: "'appCategories'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'secondaryCategory?': type({
      'data?': type({ id: 'string', type: "'appCategories'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'secondarySubcategoryOne?': type({
      'data?': type({ id: 'string', type: "'appCategories'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'secondarySubcategoryTwo?': type({
      'data?': type({ id: 'string', type: "'appCategories'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appInfos'",
})

export type AppInfo = typeof AppInfoSchema.infer

export const AppInfoLocalizationSchema = type({
  'attributes?': type({
    'locale?': 'string',
    'name?': 'string',
    'privacyPolicyText?': 'string',
    'privacyPolicyUrl?': 'string',
    'subtitle?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'appInfo?': type({
      'data?': type({ id: 'string', type: "'appInfos'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appInfoLocalizations'",
})

export type AppInfoLocalization = typeof AppInfoLocalizationSchema.infer

export const AppInfoLocalizationCreateRequestSchema = type({
  data: type({
    attributes: type({
      locale: 'string',
      'name?': 'string',
      'privacyPolicyText?': 'string',
      'privacyPolicyUrl?': 'string',
      'subtitle?': 'string',
    }),
    relationships: type({ appInfo: type({ data: type({ id: 'string', type: "'appInfos'" }) }) }),
    type: "'appInfoLocalizations'",
  }),
})

export type AppInfoLocalizationCreateRequest = typeof AppInfoLocalizationCreateRequestSchema.infer

export const AppInfoLocalizationResponseSchema = type({
  data: AppInfoLocalizationSchema,
  links: DocumentLinksSchema,
})

export type AppInfoLocalizationResponse = typeof AppInfoLocalizationResponseSchema.infer

export const AppInfoLocalizationUpdateRequestSchema = type({
  data: type({
    'attributes?': type({
      'name?': 'string',
      'privacyPolicyText?': 'string',
      'privacyPolicyUrl?': 'string',
      'subtitle?': 'string',
    }),
    id: 'string',
    type: "'appInfoLocalizations'",
  }),
})

export type AppInfoLocalizationUpdateRequest = typeof AppInfoLocalizationUpdateRequestSchema.infer

export const AppInfoLocalizationsResponseSchema = type({
  data: type(AppInfoLocalizationSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppInfoLocalizationsResponse = typeof AppInfoLocalizationsResponseSchema.infer

export const AppInfoResponseSchema = type({
  data: AppInfoSchema,
  'included?': type(
    type(
      type(
        type(
          type(
            type(type(AppInfoLocalizationSchema).or(AppCategorySchema)).or(AppCategorySchema),
          ).or(AppCategorySchema),
        ).or(AppCategorySchema),
      ).or(AppCategorySchema),
    ).or(AppCategorySchema),
  ).array(),
  links: DocumentLinksSchema,
})

export type AppInfoResponse = typeof AppInfoResponseSchema.infer

export const AppInfoUpdateRequestSchema = type({
  data: type({
    id: 'string',
    'relationships?': type({
      'primaryCategory?': type({ 'data?': type({ id: 'string', type: "'appCategories'" }) }),
      'primarySubcategoryOne?': type({ 'data?': type({ id: 'string', type: "'appCategories'" }) }),
      'primarySubcategoryTwo?': type({ 'data?': type({ id: 'string', type: "'appCategories'" }) }),
      'secondaryCategory?': type({ 'data?': type({ id: 'string', type: "'appCategories'" }) }),
      'secondarySubcategoryOne?': type({
        'data?': type({ id: 'string', type: "'appCategories'" }),
      }),
      'secondarySubcategoryTwo?': type({
        'data?': type({ id: 'string', type: "'appCategories'" }),
      }),
    }),
    type: "'appInfos'",
  }),
})

export type AppInfoUpdateRequest = typeof AppInfoUpdateRequestSchema.infer

export const AppInfosResponseSchema = type({
  data: type(AppInfoSchema).array(),
  'included?': type(
    type(
      type(
        type(
          type(
            type(type(AppInfoLocalizationSchema).or(AppCategorySchema)).or(AppCategorySchema),
          ).or(AppCategorySchema),
        ).or(AppCategorySchema),
      ).or(AppCategorySchema),
    ).or(AppCategorySchema),
  ).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppInfosResponse = typeof AppInfosResponseSchema.infer

export const AppMediaStateErrorSchema = type({ 'code?': 'string', 'description?': 'string' })

export type AppMediaStateError = typeof AppMediaStateErrorSchema.infer

export const AppMediaAssetStateSchema = type({
  'errors?': type(AppMediaStateErrorSchema).array(),
  'state?': "'AWAITING_UPLOAD' | 'UPLOAD_COMPLETE' | 'COMPLETE' | 'FAILED'",
  'warnings?': type(AppMediaStateErrorSchema).array(),
})

export type AppMediaAssetState = typeof AppMediaAssetStateSchema.infer

export const AppPreOrderSchema = type({
  'attributes?': type({
    'appReleaseDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'preOrderAvailableDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'app?': type({
      'data?': type({ id: 'string', type: "'apps'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appPreOrders'",
})

export type AppPreOrder = typeof AppPreOrderSchema.infer

export const AppPreOrderCreateRequestSchema = type({
  data: type({
    'attributes?': type({
      'appReleaseDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
    relationships: type({ app: type({ data: type({ id: 'string', type: "'apps'" }) }) }),
    type: "'appPreOrders'",
  }),
})

export type AppPreOrderCreateRequest = typeof AppPreOrderCreateRequestSchema.infer

export const AppPreOrderResponseSchema = type({
  data: AppPreOrderSchema,
  links: DocumentLinksSchema,
})

export type AppPreOrderResponse = typeof AppPreOrderResponseSchema.infer

export const AppPreOrderUpdateRequestSchema = type({
  data: type({
    'attributes?': type({
      'appReleaseDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    }),
    id: 'string',
    type: "'appPreOrders'",
  }),
})

export type AppPreOrderUpdateRequest = typeof AppPreOrderUpdateRequestSchema.infer

export const ImageAssetSchema = type({
  'height?': 'number.integer',
  'templateUrl?': 'string',
  'width?': 'number.integer',
})

export type ImageAsset = typeof ImageAssetSchema.infer

export const UploadOperationHeaderSchema = type({ 'name?': 'string', 'value?': 'string' })

export type UploadOperationHeader = typeof UploadOperationHeaderSchema.infer

export const UploadOperationSchema = type({
  'length?': 'number.integer',
  'method?': 'string',
  'offset?': 'number.integer',
  'requestHeaders?': type(UploadOperationHeaderSchema).array(),
  'url?': 'string',
})

export type UploadOperation = typeof UploadOperationSchema.infer

export const AppPreviewSchema = type({
  'attributes?': type({
    'assetDeliveryState?': AppMediaAssetStateSchema,
    'fileName?': 'string',
    'fileSize?': 'number.integer',
    'mimeType?': 'string',
    'previewFrameTimeCode?': 'string',
    'previewImage?': ImageAssetSchema,
    'sourceFileChecksum?': 'string',
    'uploadOperations?': type(UploadOperationSchema).array(),
    'videoUrl?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'appPreviewSet?': type({
      'data?': type({ id: 'string', type: "'appPreviewSets'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appPreviews'",
})

export type AppPreview = typeof AppPreviewSchema.infer

export const AppPreviewCreateRequestSchema = type({
  data: type({
    attributes: type({
      fileName: 'string',
      fileSize: 'number.integer',
      'mimeType?': 'string',
      'previewFrameTimeCode?': 'string',
    }),
    relationships: type({
      appPreviewSet: type({ data: type({ id: 'string', type: "'appPreviewSets'" }) }),
    }),
    type: "'appPreviews'",
  }),
})

export type AppPreviewCreateRequest = typeof AppPreviewCreateRequestSchema.infer

export const AppPreviewResponseSchema = type({ data: AppPreviewSchema, links: DocumentLinksSchema })

export type AppPreviewResponse = typeof AppPreviewResponseSchema.infer

export const PreviewTypeSchema = type(
  "'IPHONE_65' | 'IPHONE_58' | 'IPHONE_55' | 'IPHONE_47' | 'IPHONE_40' | 'IPHONE_35' | 'IPAD_PRO_3GEN_129' | 'IPAD_PRO_3GEN_11' | 'IPAD_PRO_129' | 'IPAD_105' | 'IPAD_97' | 'DESKTOP' | 'WATCH_SERIES_4' | 'WATCH_SERIES_3' | 'APPLE_TV'",
)

export type PreviewType = typeof PreviewTypeSchema.infer

export const AppPreviewSetSchema = type({
  'attributes?': type({ 'previewType?': PreviewTypeSchema }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'appPreviews?': type({
      'data?': type(type({ id: 'string', type: "'appPreviews'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'appStoreVersionLocalization?': type({
      'data?': type({ id: 'string', type: "'appStoreVersionLocalizations'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appPreviewSets'",
})

export type AppPreviewSet = typeof AppPreviewSetSchema.infer

export const AppPreviewSetAppPreviewsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'appPreviews'" })).array(),
})

export type AppPreviewSetAppPreviewsLinkagesRequest =
  typeof AppPreviewSetAppPreviewsLinkagesRequestSchema.infer

export const AppPreviewSetAppPreviewsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'appPreviews'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppPreviewSetAppPreviewsLinkagesResponse =
  typeof AppPreviewSetAppPreviewsLinkagesResponseSchema.infer

export const AppPreviewSetCreateRequestSchema = type({
  data: type({
    attributes: type({ previewType: PreviewTypeSchema }),
    relationships: type({
      appStoreVersionLocalization: type({
        data: type({ id: 'string', type: "'appStoreVersionLocalizations'" }),
      }),
    }),
    type: "'appPreviewSets'",
  }),
})

export type AppPreviewSetCreateRequest = typeof AppPreviewSetCreateRequestSchema.infer

export const AppPreviewSetResponseSchema = type({
  data: AppPreviewSetSchema,
  'included?': type(AppPreviewSchema).array(),
  links: DocumentLinksSchema,
})

export type AppPreviewSetResponse = typeof AppPreviewSetResponseSchema.infer

export const AppPreviewSetsResponseSchema = type({
  data: type(AppPreviewSetSchema).array(),
  'included?': type(AppPreviewSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppPreviewSetsResponse = typeof AppPreviewSetsResponseSchema.infer

export const AppPreviewUpdateRequestSchema = type({
  data: type({
    'attributes?': type({
      'previewFrameTimeCode?': 'string',
      'sourceFileChecksum?': 'string',
      'uploaded?': 'boolean',
    }),
    id: 'string',
    type: "'appPreviews'",
  }),
})

export type AppPreviewUpdateRequest = typeof AppPreviewUpdateRequestSchema.infer

export const AppPreviewsResponseSchema = type({
  data: type(AppPreviewSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppPreviewsResponse = typeof AppPreviewsResponseSchema.infer

export const AppPriceSchema = type({
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'app?': type({
      'data?': type({ id: 'string', type: "'apps'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'priceTier?': type({
      'data?': type({ id: 'string', type: "'appPriceTiers'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appPrices'",
})

export type AppPrice = typeof AppPriceSchema.infer

export const AppPricePointSchema = type({
  'attributes?': type({ 'customerPrice?': 'string', 'proceeds?': 'string' }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'priceTier?': type({
      'data?': type({ id: 'string', type: "'appPriceTiers'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'territory?': type({
      'data?': type({ id: 'string', type: "'territories'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appPricePoints'",
})

export type AppPricePoint = typeof AppPricePointSchema.infer

export const TerritorySchema = type({
  'attributes?': type({ 'currency?': 'string' }),
  id: 'string',
  links: ResourceLinksSchema,
  type: "'territories'",
})

export type Territory = typeof TerritorySchema.infer

export const AppPricePointResponseSchema = type({
  data: AppPricePointSchema,
  'included?': type(TerritorySchema).array(),
  links: DocumentLinksSchema,
})

export type AppPricePointResponse = typeof AppPricePointResponseSchema.infer

export const AppPricePointsResponseSchema = type({
  data: type(AppPricePointSchema).array(),
  'included?': type(TerritorySchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppPricePointsResponse = typeof AppPricePointsResponseSchema.infer

export const AppPriceResponseSchema = type({ data: AppPriceSchema, links: DocumentLinksSchema })

export type AppPriceResponse = typeof AppPriceResponseSchema.infer

export const AppPriceTierSchema = type({
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'pricePoints?': type({
      'data?': type(type({ id: 'string', type: "'appPricePoints'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
  }),
  type: "'appPriceTiers'",
})

export type AppPriceTier = typeof AppPriceTierSchema.infer

export const AppPriceTierResponseSchema = type({
  data: AppPriceTierSchema,
  'included?': type(AppPricePointSchema).array(),
  links: DocumentLinksSchema,
})

export type AppPriceTierResponse = typeof AppPriceTierResponseSchema.infer

export const AppPriceTiersResponseSchema = type({
  data: type(AppPriceTierSchema).array(),
  'included?': type(AppPricePointSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppPriceTiersResponse = typeof AppPriceTiersResponseSchema.infer

export const AppPricesResponseSchema = type({
  data: type(AppPriceSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppPricesResponse = typeof AppPricesResponseSchema.infer

export const BetaGroupSchema = type({
  'attributes?': type({
    'createdDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'feedbackEnabled?': 'boolean',
    'isInternalGroup?': 'boolean',
    'name?': 'string',
    'publicLink?': 'string',
    'publicLinkEnabled?': 'boolean',
    'publicLinkId?': 'string',
    'publicLinkLimit?': 'number.integer',
    'publicLinkLimitEnabled?': 'boolean',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'app?': type({
      'data?': type({ id: 'string', type: "'apps'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'betaTesters?': type({
      'data?': type(type({ id: 'string', type: "'betaTesters'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'builds?': type({
      'data?': type(type({ id: 'string', type: "'builds'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
  }),
  type: "'betaGroups'",
})

export type BetaGroup = typeof BetaGroupSchema.infer

export const AppStoreVersionSchema = type({
  'attributes?': type({
    'appStoreState?': AppStoreVersionStateSchema,
    'copyright?': 'string',
    'createdDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'downloadable?': 'boolean',
    'earliestReleaseDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'platform?': PlatformSchema,
    'releaseType?': "'MANUAL' | 'AFTER_APPROVAL' | 'SCHEDULED'",
    'usesIdfa?': 'boolean',
    'versionString?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'ageRatingDeclaration?': type({
      'data?': type({ id: 'string', type: "'ageRatingDeclarations'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'app?': type({
      'data?': type({ id: 'string', type: "'apps'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'appStoreReviewDetail?': type({
      'data?': type({ id: 'string', type: "'appStoreReviewDetails'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'appStoreVersionLocalizations?': type({
      'data?': type(type({ id: 'string', type: "'appStoreVersionLocalizations'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'appStoreVersionPhasedRelease?': type({
      'data?': type({ id: 'string', type: "'appStoreVersionPhasedReleases'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'appStoreVersionSubmission?': type({
      'data?': type({ id: 'string', type: "'appStoreVersionSubmissions'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'build?': type({
      'data?': type({ id: 'string', type: "'builds'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'idfaDeclaration?': type({
      'data?': type({ id: 'string', type: "'idfaDeclarations'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'routingAppCoverage?': type({
      'data?': type({ id: 'string', type: "'routingAppCoverages'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appStoreVersions'",
})

export type AppStoreVersion = typeof AppStoreVersionSchema.infer

export const PrereleaseVersionSchema = type({
  'attributes?': type({ 'platform?': PlatformSchema, 'version?': 'string' }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'app?': type({
      'data?': type({ id: 'string', type: "'apps'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'builds?': type({
      'data?': type(type({ id: 'string', type: "'builds'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
  }),
  type: "'preReleaseVersions'",
})

export type PrereleaseVersion = typeof PrereleaseVersionSchema.infer

export const BetaAppLocalizationSchema = type({
  'attributes?': type({
    'description?': 'string',
    'feedbackEmail?': 'string',
    'locale?': 'string',
    'marketingUrl?': 'string',
    'privacyPolicyUrl?': 'string',
    'tvOsPrivacyPolicy?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'app?': type({
      'data?': type({ id: 'string', type: "'apps'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'betaAppLocalizations'",
})

export type BetaAppLocalization = typeof BetaAppLocalizationSchema.infer

export const BuildSchema = type({
  'attributes?': type({
    'expirationDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'expired?': 'boolean',
    'iconAssetToken?': ImageAssetSchema,
    'minOsVersion?': 'string',
    'processingState?': "'PROCESSING' | 'FAILED' | 'INVALID' | 'VALID'",
    'uploadedDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'usesNonExemptEncryption?': 'boolean',
    'version?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'app?': type({
      'data?': type({ id: 'string', type: "'apps'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'appEncryptionDeclaration?': type({
      'data?': type({ id: 'string', type: "'appEncryptionDeclarations'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'appStoreVersion?': type({
      'data?': type({ id: 'string', type: "'appStoreVersions'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'betaAppReviewSubmission?': type({
      'data?': type({ id: 'string', type: "'betaAppReviewSubmissions'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'betaBuildLocalizations?': type({
      'data?': type(type({ id: 'string', type: "'betaBuildLocalizations'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'buildBetaDetail?': type({
      'data?': type({ id: 'string', type: "'buildBetaDetails'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'icons?': type({
      'data?': type(type({ id: 'string', type: "'buildIcons'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'individualTesters?': type({
      'data?': type(type({ id: 'string', type: "'betaTesters'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'preReleaseVersion?': type({
      'data?': type({ id: 'string', type: "'preReleaseVersions'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'builds'",
})

export type Build = typeof BuildSchema.infer

export const BetaLicenseAgreementSchema = type({
  'attributes?': type({ 'agreementText?': 'string' }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'app?': type({
      'data?': type({ id: 'string', type: "'apps'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'betaLicenseAgreements'",
})

export type BetaLicenseAgreement = typeof BetaLicenseAgreementSchema.infer

export const BetaAppReviewDetailSchema = type({
  'attributes?': type({
    'contactEmail?': 'string',
    'contactFirstName?': 'string',
    'contactLastName?': 'string',
    'contactPhone?': 'string',
    'demoAccountName?': 'string',
    'demoAccountPassword?': 'string',
    'demoAccountRequired?': 'boolean',
    'notes?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'app?': type({
      'data?': type({ id: 'string', type: "'apps'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'betaAppReviewDetails'",
})

export type BetaAppReviewDetail = typeof BetaAppReviewDetailSchema.infer

export const EndUserLicenseAgreementSchema = type({
  'attributes?': type({ 'agreementText?': 'string' }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'app?': type({
      'data?': type({ id: 'string', type: "'apps'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'territories?': type({
      'data?': type(type({ id: 'string', type: "'territories'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
  }),
  type: "'endUserLicenseAgreements'",
})

export type EndUserLicenseAgreement = typeof EndUserLicenseAgreementSchema.infer

export const InAppPurchaseSchema = type({
  'attributes?': type({
    'inAppPurchaseType?':
      "'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION' | 'NON_CONSUMABLE' | 'CONSUMABLE' | 'NON_RENEWING_SUBSCRIPTION' | 'FREE_SUBSCRIPTION'",
    'productId?': 'string',
    'referenceName?': 'string',
    'state?': type.enumerated(
      'CREATED',
      'DEVELOPER_SIGNED_OFF',
      'DEVELOPER_ACTION_NEEDED',
      'DELETION_IN_PROGRESS',
      'APPROVED',
      'DELETED',
      'REMOVED_FROM_SALE',
      'DEVELOPER_REMOVED_FROM_SALE',
      'WAITING_FOR_UPLOAD',
      'PROCESSING_CONTENT',
      'REPLACED',
      'REJECTED',
      'WAITING_FOR_SCREENSHOT',
      'PREPARE_FOR_SUBMISSION',
      'MISSING_METADATA',
      'READY_TO_SUBMIT',
      'WAITING_FOR_REVIEW',
      'IN_REVIEW',
      'PENDING_DEVELOPER_RELEASE',
    ),
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'apps?': type({
      'data?': type(type({ id: 'string', type: "'apps'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
  }),
  type: "'inAppPurchases'",
})

export type InAppPurchase = typeof InAppPurchaseSchema.infer

export const GameCenterEnabledVersionSchema = type({
  'attributes?': type({
    'iconAsset?': ImageAssetSchema,
    'platform?': PlatformSchema,
    'versionString?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'app?': type({
      'data?': type({ id: 'string', type: "'apps'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'compatibleVersions?': type({
      'data?': type(type({ id: 'string', type: "'gameCenterEnabledVersions'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
  }),
  type: "'gameCenterEnabledVersions'",
})

export type GameCenterEnabledVersion = typeof GameCenterEnabledVersionSchema.infer

export const PerfPowerMetricSchema = type({
  'attributes?': type({
    'deviceType?': 'string',
    'metricType?':
      "'DISK' | 'HANG' | 'BATTERY' | 'LAUNCH' | 'MEMORY' | 'ANIMATION' | 'TERMINATION'",
    'platform?': "'IOS'",
  }),
  id: 'string',
  links: ResourceLinksSchema,
  type: "'perfPowerMetrics'",
})

export type PerfPowerMetric = typeof PerfPowerMetricSchema.infer

export const AppResponseSchema = type({
  data: AppSchema,
  'included?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(type(BetaGroupSchema).or(AppStoreVersionSchema)).or(
                              PrereleaseVersionSchema,
                            ),
                          ).or(BetaAppLocalizationSchema),
                        ).or(BuildSchema),
                      ).or(BetaLicenseAgreementSchema),
                    ).or(BetaAppReviewDetailSchema),
                  ).or(AppInfoSchema),
                ).or(EndUserLicenseAgreementSchema),
              ).or(AppPreOrderSchema),
            ).or(AppPriceSchema),
          ).or(TerritorySchema),
        ).or(InAppPurchaseSchema),
      ).or(GameCenterEnabledVersionSchema),
    ).or(PerfPowerMetricSchema),
  ).array(),
  links: DocumentLinksSchema,
})

export type AppResponse = typeof AppResponseSchema.infer

export const AppScreenshotSchema = type({
  'attributes?': type({
    'assetDeliveryState?': AppMediaAssetStateSchema,
    'assetToken?': 'string',
    'assetType?': 'string',
    'fileName?': 'string',
    'fileSize?': 'number.integer',
    'imageAsset?': ImageAssetSchema,
    'sourceFileChecksum?': 'string',
    'uploadOperations?': type(UploadOperationSchema).array(),
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'appScreenshotSet?': type({
      'data?': type({ id: 'string', type: "'appScreenshotSets'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appScreenshots'",
})

export type AppScreenshot = typeof AppScreenshotSchema.infer

export const AppScreenshotCreateRequestSchema = type({
  data: type({
    attributes: type({ fileName: 'string', fileSize: 'number.integer' }),
    relationships: type({
      appScreenshotSet: type({ data: type({ id: 'string', type: "'appScreenshotSets'" }) }),
    }),
    type: "'appScreenshots'",
  }),
})

export type AppScreenshotCreateRequest = typeof AppScreenshotCreateRequestSchema.infer

export const AppScreenshotResponseSchema = type({
  data: AppScreenshotSchema,
  links: DocumentLinksSchema,
})

export type AppScreenshotResponse = typeof AppScreenshotResponseSchema.infer

export const ScreenshotDisplayTypeSchema = type.enumerated(
  'APP_IPHONE_65',
  'APP_IPHONE_58',
  'APP_IPHONE_55',
  'APP_IPHONE_47',
  'APP_IPHONE_40',
  'APP_IPHONE_35',
  'APP_IPAD_PRO_3GEN_129',
  'APP_IPAD_PRO_3GEN_11',
  'APP_IPAD_PRO_129',
  'APP_IPAD_105',
  'APP_IPAD_97',
  'APP_DESKTOP',
  'APP_WATCH_SERIES_4',
  'APP_WATCH_SERIES_3',
  'APP_APPLE_TV',
  'IMESSAGE_APP_IPHONE_65',
  'IMESSAGE_APP_IPHONE_58',
  'IMESSAGE_APP_IPHONE_55',
  'IMESSAGE_APP_IPHONE_47',
  'IMESSAGE_APP_IPHONE_40',
  'IMESSAGE_APP_IPAD_PRO_3GEN_129',
  'IMESSAGE_APP_IPAD_PRO_3GEN_11',
  'IMESSAGE_APP_IPAD_PRO_129',
  'IMESSAGE_APP_IPAD_105',
  'IMESSAGE_APP_IPAD_97',
)

export type ScreenshotDisplayType = typeof ScreenshotDisplayTypeSchema.infer

export const AppScreenshotSetSchema = type({
  'attributes?': type({ 'screenshotDisplayType?': ScreenshotDisplayTypeSchema }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'appScreenshots?': type({
      'data?': type(type({ id: 'string', type: "'appScreenshots'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'appStoreVersionLocalization?': type({
      'data?': type({ id: 'string', type: "'appStoreVersionLocalizations'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appScreenshotSets'",
})

export type AppScreenshotSet = typeof AppScreenshotSetSchema.infer

export const AppScreenshotSetAppScreenshotsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'appScreenshots'" })).array(),
})

export type AppScreenshotSetAppScreenshotsLinkagesRequest =
  typeof AppScreenshotSetAppScreenshotsLinkagesRequestSchema.infer

export const AppScreenshotSetAppScreenshotsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'appScreenshots'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppScreenshotSetAppScreenshotsLinkagesResponse =
  typeof AppScreenshotSetAppScreenshotsLinkagesResponseSchema.infer

export const AppScreenshotSetCreateRequestSchema = type({
  data: type({
    attributes: type({ screenshotDisplayType: ScreenshotDisplayTypeSchema }),
    relationships: type({
      appStoreVersionLocalization: type({
        data: type({ id: 'string', type: "'appStoreVersionLocalizations'" }),
      }),
    }),
    type: "'appScreenshotSets'",
  }),
})

export type AppScreenshotSetCreateRequest = typeof AppScreenshotSetCreateRequestSchema.infer

export const AppScreenshotSetResponseSchema = type({
  data: AppScreenshotSetSchema,
  'included?': type(AppScreenshotSchema).array(),
  links: DocumentLinksSchema,
})

export type AppScreenshotSetResponse = typeof AppScreenshotSetResponseSchema.infer

export const AppScreenshotSetsResponseSchema = type({
  data: type(AppScreenshotSetSchema).array(),
  'included?': type(AppScreenshotSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppScreenshotSetsResponse = typeof AppScreenshotSetsResponseSchema.infer

export const AppScreenshotUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'sourceFileChecksum?': 'string', 'uploaded?': 'boolean' }),
    id: 'string',
    type: "'appScreenshots'",
  }),
})

export type AppScreenshotUpdateRequest = typeof AppScreenshotUpdateRequestSchema.infer

export const AppScreenshotsResponseSchema = type({
  data: type(AppScreenshotSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppScreenshotsResponse = typeof AppScreenshotsResponseSchema.infer

export const AppStoreReviewAttachmentSchema = type({
  'attributes?': type({
    'assetDeliveryState?': AppMediaAssetStateSchema,
    'fileName?': 'string',
    'fileSize?': 'number.integer',
    'sourceFileChecksum?': 'string',
    'uploadOperations?': type(UploadOperationSchema).array(),
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'appStoreReviewDetail?': type({
      'data?': type({ id: 'string', type: "'appStoreReviewDetails'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appStoreReviewAttachments'",
})

export type AppStoreReviewAttachment = typeof AppStoreReviewAttachmentSchema.infer

export const AppStoreReviewAttachmentCreateRequestSchema = type({
  data: type({
    attributes: type({ fileName: 'string', fileSize: 'number.integer' }),
    relationships: type({
      appStoreReviewDetail: type({ data: type({ id: 'string', type: "'appStoreReviewDetails'" }) }),
    }),
    type: "'appStoreReviewAttachments'",
  }),
})

export type AppStoreReviewAttachmentCreateRequest =
  typeof AppStoreReviewAttachmentCreateRequestSchema.infer

export const AppStoreReviewAttachmentResponseSchema = type({
  data: AppStoreReviewAttachmentSchema,
  links: DocumentLinksSchema,
})

export type AppStoreReviewAttachmentResponse = typeof AppStoreReviewAttachmentResponseSchema.infer

export const AppStoreReviewAttachmentUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'sourceFileChecksum?': 'string', 'uploaded?': 'boolean' }),
    id: 'string',
    type: "'appStoreReviewAttachments'",
  }),
})

export type AppStoreReviewAttachmentUpdateRequest =
  typeof AppStoreReviewAttachmentUpdateRequestSchema.infer

export const AppStoreReviewAttachmentsResponseSchema = type({
  data: type(AppStoreReviewAttachmentSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppStoreReviewAttachmentsResponse = typeof AppStoreReviewAttachmentsResponseSchema.infer

export const AppStoreReviewDetailSchema = type({
  'attributes?': type({
    'contactEmail?': 'string',
    'contactFirstName?': 'string',
    'contactLastName?': 'string',
    'contactPhone?': 'string',
    'demoAccountName?': 'string',
    'demoAccountPassword?': 'string',
    'demoAccountRequired?': 'boolean',
    'notes?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'appStoreReviewAttachments?': type({
      'data?': type(type({ id: 'string', type: "'appStoreReviewAttachments'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'appStoreVersion?': type({
      'data?': type({ id: 'string', type: "'appStoreVersions'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appStoreReviewDetails'",
})

export type AppStoreReviewDetail = typeof AppStoreReviewDetailSchema.infer

export const AppStoreReviewDetailCreateRequestSchema = type({
  data: type({
    'attributes?': type({
      'contactEmail?': 'string',
      'contactFirstName?': 'string',
      'contactLastName?': 'string',
      'contactPhone?': 'string',
      'demoAccountName?': 'string',
      'demoAccountPassword?': 'string',
      'demoAccountRequired?': 'boolean',
      'notes?': 'string',
    }),
    relationships: type({
      appStoreVersion: type({ data: type({ id: 'string', type: "'appStoreVersions'" }) }),
    }),
    type: "'appStoreReviewDetails'",
  }),
})

export type AppStoreReviewDetailCreateRequest = typeof AppStoreReviewDetailCreateRequestSchema.infer

export const AppStoreReviewDetailResponseSchema = type({
  data: AppStoreReviewDetailSchema,
  'included?': type(AppStoreReviewAttachmentSchema).array(),
  links: DocumentLinksSchema,
})

export type AppStoreReviewDetailResponse = typeof AppStoreReviewDetailResponseSchema.infer

export const AppStoreReviewDetailUpdateRequestSchema = type({
  data: type({
    'attributes?': type({
      'contactEmail?': 'string',
      'contactFirstName?': 'string',
      'contactLastName?': 'string',
      'contactPhone?': 'string',
      'demoAccountName?': 'string',
      'demoAccountPassword?': 'string',
      'demoAccountRequired?': 'boolean',
      'notes?': 'string',
    }),
    id: 'string',
    type: "'appStoreReviewDetails'",
  }),
})

export type AppStoreReviewDetailUpdateRequest = typeof AppStoreReviewDetailUpdateRequestSchema.infer

export const AppStoreVersionBuildLinkageRequestSchema = type({
  data: type({ id: 'string', type: "'builds'" }),
})

export type AppStoreVersionBuildLinkageRequest =
  typeof AppStoreVersionBuildLinkageRequestSchema.infer

export const AppStoreVersionBuildLinkageResponseSchema = type({
  data: type({ id: 'string', type: "'builds'" }),
  links: DocumentLinksSchema,
})

export type AppStoreVersionBuildLinkageResponse =
  typeof AppStoreVersionBuildLinkageResponseSchema.infer

export const AppStoreVersionCreateRequestSchema = type({
  data: type({
    attributes: type({
      'copyright?': 'string',
      'earliestReleaseDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      platform: PlatformSchema,
      'releaseType?': "'MANUAL' | 'AFTER_APPROVAL' | 'SCHEDULED'",
      'usesIdfa?': 'boolean',
      versionString: 'string',
    }),
    relationships: type({
      app: type({ data: type({ id: 'string', type: "'apps'" }) }),
      'build?': type({ 'data?': type({ id: 'string', type: "'builds'" }) }),
    }),
    type: "'appStoreVersions'",
  }),
})

export type AppStoreVersionCreateRequest = typeof AppStoreVersionCreateRequestSchema.infer

export const AppStoreVersionLocalizationSchema = type({
  'attributes?': type({
    'description?': 'string',
    'keywords?': 'string',
    'locale?': 'string',
    'marketingUrl?': 'string.url',
    'promotionalText?': 'string',
    'supportUrl?': 'string.url',
    'whatsNew?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'appPreviewSets?': type({
      'data?': type(type({ id: 'string', type: "'appPreviewSets'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'appScreenshotSets?': type({
      'data?': type(type({ id: 'string', type: "'appScreenshotSets'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'appStoreVersion?': type({
      'data?': type({ id: 'string', type: "'appStoreVersions'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appStoreVersionLocalizations'",
})

export type AppStoreVersionLocalization = typeof AppStoreVersionLocalizationSchema.infer

export const AppStoreVersionLocalizationCreateRequestSchema = type({
  data: type({
    attributes: type({
      'description?': 'string',
      'keywords?': 'string',
      locale: 'string',
      'marketingUrl?': 'string.url',
      'promotionalText?': 'string',
      'supportUrl?': 'string.url',
      'whatsNew?': 'string',
    }),
    relationships: type({
      appStoreVersion: type({ data: type({ id: 'string', type: "'appStoreVersions'" }) }),
    }),
    type: "'appStoreVersionLocalizations'",
  }),
})

export type AppStoreVersionLocalizationCreateRequest =
  typeof AppStoreVersionLocalizationCreateRequestSchema.infer

export const AppStoreVersionLocalizationResponseSchema = type({
  data: AppStoreVersionLocalizationSchema,
  'included?': type(type(AppScreenshotSetSchema).or(AppPreviewSetSchema)).array(),
  links: DocumentLinksSchema,
})

export type AppStoreVersionLocalizationResponse =
  typeof AppStoreVersionLocalizationResponseSchema.infer

export const AppStoreVersionLocalizationUpdateRequestSchema = type({
  data: type({
    'attributes?': type({
      'description?': 'string',
      'keywords?': 'string',
      'marketingUrl?': 'string.url',
      'promotionalText?': 'string',
      'supportUrl?': 'string.url',
      'whatsNew?': 'string',
    }),
    id: 'string',
    type: "'appStoreVersionLocalizations'",
  }),
})

export type AppStoreVersionLocalizationUpdateRequest =
  typeof AppStoreVersionLocalizationUpdateRequestSchema.infer

export const AppStoreVersionLocalizationsResponseSchema = type({
  data: type(AppStoreVersionLocalizationSchema).array(),
  'included?': type(type(AppScreenshotSetSchema).or(AppPreviewSetSchema)).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppStoreVersionLocalizationsResponse =
  typeof AppStoreVersionLocalizationsResponseSchema.infer

export const PhasedReleaseStateSchema = type("'INACTIVE' | 'ACTIVE' | 'PAUSED' | 'COMPLETE'")

export type PhasedReleaseState = typeof PhasedReleaseStateSchema.infer

export const AppStoreVersionPhasedReleaseSchema = type({
  'attributes?': type({
    'currentDayNumber?': 'number.integer',
    'phasedReleaseState?': PhasedReleaseStateSchema,
    'startDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'totalPauseDuration?': 'number.integer',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  type: "'appStoreVersionPhasedReleases'",
})

export type AppStoreVersionPhasedRelease = typeof AppStoreVersionPhasedReleaseSchema.infer

export const AppStoreVersionPhasedReleaseCreateRequestSchema = type({
  data: type({
    'attributes?': type({ 'phasedReleaseState?': PhasedReleaseStateSchema }),
    relationships: type({
      appStoreVersion: type({ data: type({ id: 'string', type: "'appStoreVersions'" }) }),
    }),
    type: "'appStoreVersionPhasedReleases'",
  }),
})

export type AppStoreVersionPhasedReleaseCreateRequest =
  typeof AppStoreVersionPhasedReleaseCreateRequestSchema.infer

export const AppStoreVersionPhasedReleaseResponseSchema = type({
  data: AppStoreVersionPhasedReleaseSchema,
  links: DocumentLinksSchema,
})

export type AppStoreVersionPhasedReleaseResponse =
  typeof AppStoreVersionPhasedReleaseResponseSchema.infer

export const AppStoreVersionPhasedReleaseUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'phasedReleaseState?': PhasedReleaseStateSchema }),
    id: 'string',
    type: "'appStoreVersionPhasedReleases'",
  }),
})

export type AppStoreVersionPhasedReleaseUpdateRequest =
  typeof AppStoreVersionPhasedReleaseUpdateRequestSchema.infer

export const RoutingAppCoverageSchema = type({
  'attributes?': type({
    'assetDeliveryState?': AppMediaAssetStateSchema,
    'fileName?': 'string',
    'fileSize?': 'number.integer',
    'sourceFileChecksum?': 'string',
    'uploadOperations?': type(UploadOperationSchema).array(),
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'appStoreVersion?': type({
      'data?': type({ id: 'string', type: "'appStoreVersions'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'routingAppCoverages'",
})

export type RoutingAppCoverage = typeof RoutingAppCoverageSchema.infer

export const AppStoreVersionSubmissionSchema = type({
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'appStoreVersion?': type({
      'data?': type({ id: 'string', type: "'appStoreVersions'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'appStoreVersionSubmissions'",
})

export type AppStoreVersionSubmission = typeof AppStoreVersionSubmissionSchema.infer

export const IdfaDeclarationSchema = type({
  'attributes?': type({
    'attributesActionWithPreviousAd?': 'boolean',
    'attributesAppInstallationToPreviousAd?': 'boolean',
    'honorsLimitedAdTracking?': 'boolean',
    'servesAds?': 'boolean',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'appStoreVersion?': type({
      'data?': type({ id: 'string', type: "'appStoreVersions'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'idfaDeclarations'",
})

export type IdfaDeclaration = typeof IdfaDeclarationSchema.infer

export const AppStoreVersionResponseSchema = type({
  data: AppStoreVersionSchema,
  'included?': type(
    type(
      type(
        type(
          type(
            type(
              type(type(AgeRatingDeclarationSchema).or(AppStoreVersionLocalizationSchema)).or(
                BuildSchema,
              ),
            ).or(AppStoreVersionPhasedReleaseSchema),
          ).or(RoutingAppCoverageSchema),
        ).or(AppStoreReviewDetailSchema),
      ).or(AppStoreVersionSubmissionSchema),
    ).or(IdfaDeclarationSchema),
  ).array(),
  links: DocumentLinksSchema,
})

export type AppStoreVersionResponse = typeof AppStoreVersionResponseSchema.infer

export const AppStoreVersionSubmissionCreateRequestSchema = type({
  data: type({
    relationships: type({
      appStoreVersion: type({ data: type({ id: 'string', type: "'appStoreVersions'" }) }),
    }),
    type: "'appStoreVersionSubmissions'",
  }),
})

export type AppStoreVersionSubmissionCreateRequest =
  typeof AppStoreVersionSubmissionCreateRequestSchema.infer

export const AppStoreVersionSubmissionResponseSchema = type({
  data: AppStoreVersionSubmissionSchema,
  links: DocumentLinksSchema,
})

export type AppStoreVersionSubmissionResponse = typeof AppStoreVersionSubmissionResponseSchema.infer

export const AppStoreVersionUpdateRequestSchema = type({
  data: type({
    'attributes?': type({
      'copyright?': 'string',
      'downloadable?': 'boolean',
      'earliestReleaseDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'releaseType?': "'MANUAL' | 'AFTER_APPROVAL' | 'SCHEDULED'",
      'usesIdfa?': 'boolean',
      'versionString?': 'string',
    }),
    id: 'string',
    'relationships?': type({
      'build?': type({ 'data?': type({ id: 'string', type: "'builds'" }) }),
    }),
    type: "'appStoreVersions'",
  }),
})

export type AppStoreVersionUpdateRequest = typeof AppStoreVersionUpdateRequestSchema.infer

export const AppStoreVersionsResponseSchema = type({
  data: type(AppStoreVersionSchema).array(),
  'included?': type(
    type(
      type(
        type(
          type(
            type(
              type(type(AgeRatingDeclarationSchema).or(AppStoreVersionLocalizationSchema)).or(
                BuildSchema,
              ),
            ).or(AppStoreVersionPhasedReleaseSchema),
          ).or(RoutingAppCoverageSchema),
        ).or(AppStoreReviewDetailSchema),
      ).or(AppStoreVersionSubmissionSchema),
    ).or(IdfaDeclarationSchema),
  ).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppStoreVersionsResponse = typeof AppStoreVersionsResponseSchema.infer

export const AppUpdateRequestSchema = type({
  data: type({
    'attributes?': type({
      'availableInNewTerritories?': 'boolean',
      'bundleId?': 'string',
      'contentRightsDeclaration?':
        "'DOES_NOT_USE_THIRD_PARTY_CONTENT' | 'USES_THIRD_PARTY_CONTENT'",
      'primaryLocale?': 'string',
    }),
    id: 'string',
    'relationships?': type({
      'availableTerritories?': type({
        'data?': type(type({ id: 'string', type: "'territories'" })).array(),
      }),
      'prices?': type({ 'data?': type(type({ id: 'string', type: "'appPrices'" })).array() }),
    }),
    type: "'apps'",
  }),
})

export type AppUpdateRequest = typeof AppUpdateRequestSchema.infer

export const AppsResponseSchema = type({
  data: type(AppSchema).array(),
  'included?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(type(BetaGroupSchema).or(AppStoreVersionSchema)).or(
                              PrereleaseVersionSchema,
                            ),
                          ).or(BetaAppLocalizationSchema),
                        ).or(BuildSchema),
                      ).or(BetaLicenseAgreementSchema),
                    ).or(BetaAppReviewDetailSchema),
                  ).or(AppInfoSchema),
                ).or(EndUserLicenseAgreementSchema),
              ).or(AppPreOrderSchema),
            ).or(AppPriceSchema),
          ).or(TerritorySchema),
        ).or(InAppPurchaseSchema),
      ).or(GameCenterEnabledVersionSchema),
    ).or(PerfPowerMetricSchema),
  ).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type AppsResponse = typeof AppsResponseSchema.infer

export const BetaAppLocalizationCreateRequestSchema = type({
  data: type({
    attributes: type({
      'description?': 'string',
      'feedbackEmail?': 'string',
      locale: 'string',
      'marketingUrl?': 'string',
      'privacyPolicyUrl?': 'string',
      'tvOsPrivacyPolicy?': 'string',
    }),
    relationships: type({ app: type({ data: type({ id: 'string', type: "'apps'" }) }) }),
    type: "'betaAppLocalizations'",
  }),
})

export type BetaAppLocalizationCreateRequest = typeof BetaAppLocalizationCreateRequestSchema.infer

export const BetaAppLocalizationResponseSchema = type({
  data: BetaAppLocalizationSchema,
  'included?': type(AppSchema).array(),
  links: DocumentLinksSchema,
})

export type BetaAppLocalizationResponse = typeof BetaAppLocalizationResponseSchema.infer

export const BetaAppLocalizationUpdateRequestSchema = type({
  data: type({
    'attributes?': type({
      'description?': 'string',
      'feedbackEmail?': 'string',
      'marketingUrl?': 'string',
      'privacyPolicyUrl?': 'string',
      'tvOsPrivacyPolicy?': 'string',
    }),
    id: 'string',
    type: "'betaAppLocalizations'",
  }),
})

export type BetaAppLocalizationUpdateRequest = typeof BetaAppLocalizationUpdateRequestSchema.infer

export const BetaAppLocalizationsResponseSchema = type({
  data: type(BetaAppLocalizationSchema).array(),
  'included?': type(AppSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BetaAppLocalizationsResponse = typeof BetaAppLocalizationsResponseSchema.infer

export const BetaAppReviewDetailResponseSchema = type({
  data: BetaAppReviewDetailSchema,
  'included?': type(AppSchema).array(),
  links: DocumentLinksSchema,
})

export type BetaAppReviewDetailResponse = typeof BetaAppReviewDetailResponseSchema.infer

export const BetaAppReviewDetailUpdateRequestSchema = type({
  data: type({
    'attributes?': type({
      'contactEmail?': 'string',
      'contactFirstName?': 'string',
      'contactLastName?': 'string',
      'contactPhone?': 'string',
      'demoAccountName?': 'string',
      'demoAccountPassword?': 'string',
      'demoAccountRequired?': 'boolean',
      'notes?': 'string',
    }),
    id: 'string',
    type: "'betaAppReviewDetails'",
  }),
})

export type BetaAppReviewDetailUpdateRequest = typeof BetaAppReviewDetailUpdateRequestSchema.infer

export const BetaAppReviewDetailsResponseSchema = type({
  data: type(BetaAppReviewDetailSchema).array(),
  'included?': type(AppSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BetaAppReviewDetailsResponse = typeof BetaAppReviewDetailsResponseSchema.infer

export const BetaReviewStateSchema = type(
  "'WAITING_FOR_REVIEW' | 'IN_REVIEW' | 'REJECTED' | 'APPROVED'",
)

export type BetaReviewState = typeof BetaReviewStateSchema.infer

export const BetaAppReviewSubmissionSchema = type({
  'attributes?': type({ 'betaReviewState?': BetaReviewStateSchema }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'build?': type({
      'data?': type({ id: 'string', type: "'builds'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'betaAppReviewSubmissions'",
})

export type BetaAppReviewSubmission = typeof BetaAppReviewSubmissionSchema.infer

export const BetaAppReviewSubmissionCreateRequestSchema = type({
  data: type({
    relationships: type({ build: type({ data: type({ id: 'string', type: "'builds'" }) }) }),
    type: "'betaAppReviewSubmissions'",
  }),
})

export type BetaAppReviewSubmissionCreateRequest =
  typeof BetaAppReviewSubmissionCreateRequestSchema.infer

export const BetaAppReviewSubmissionResponseSchema = type({
  data: BetaAppReviewSubmissionSchema,
  'included?': type(BuildSchema).array(),
  links: DocumentLinksSchema,
})

export type BetaAppReviewSubmissionResponse = typeof BetaAppReviewSubmissionResponseSchema.infer

export const BetaAppReviewSubmissionsResponseSchema = type({
  data: type(BetaAppReviewSubmissionSchema).array(),
  'included?': type(BuildSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BetaAppReviewSubmissionsResponse = typeof BetaAppReviewSubmissionsResponseSchema.infer

export const BetaBuildLocalizationSchema = type({
  'attributes?': type({ 'locale?': 'string', 'whatsNew?': 'string' }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'build?': type({
      'data?': type({ id: 'string', type: "'builds'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'betaBuildLocalizations'",
})

export type BetaBuildLocalization = typeof BetaBuildLocalizationSchema.infer

export const BetaBuildLocalizationCreateRequestSchema = type({
  data: type({
    attributes: type({ locale: 'string', 'whatsNew?': 'string' }),
    relationships: type({ build: type({ data: type({ id: 'string', type: "'builds'" }) }) }),
    type: "'betaBuildLocalizations'",
  }),
})

export type BetaBuildLocalizationCreateRequest =
  typeof BetaBuildLocalizationCreateRequestSchema.infer

export const BetaBuildLocalizationResponseSchema = type({
  data: BetaBuildLocalizationSchema,
  'included?': type(BuildSchema).array(),
  links: DocumentLinksSchema,
})

export type BetaBuildLocalizationResponse = typeof BetaBuildLocalizationResponseSchema.infer

export const BetaBuildLocalizationUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'whatsNew?': 'string' }),
    id: 'string',
    type: "'betaBuildLocalizations'",
  }),
})

export type BetaBuildLocalizationUpdateRequest =
  typeof BetaBuildLocalizationUpdateRequestSchema.infer

export const BetaBuildLocalizationsResponseSchema = type({
  data: type(BetaBuildLocalizationSchema).array(),
  'included?': type(BuildSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BetaBuildLocalizationsResponse = typeof BetaBuildLocalizationsResponseSchema.infer

export const BetaGroupBetaTestersLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
})

export type BetaGroupBetaTestersLinkagesRequest =
  typeof BetaGroupBetaTestersLinkagesRequestSchema.infer

export const BetaGroupBetaTestersLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BetaGroupBetaTestersLinkagesResponse =
  typeof BetaGroupBetaTestersLinkagesResponseSchema.infer

export const BetaGroupBuildsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'builds'" })).array(),
})

export type BetaGroupBuildsLinkagesRequest = typeof BetaGroupBuildsLinkagesRequestSchema.infer

export const BetaGroupBuildsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'builds'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BetaGroupBuildsLinkagesResponse = typeof BetaGroupBuildsLinkagesResponseSchema.infer

export const BetaGroupCreateRequestSchema = type({
  data: type({
    attributes: type({
      'feedbackEnabled?': 'boolean',
      name: 'string',
      'publicLinkEnabled?': 'boolean',
      'publicLinkLimit?': 'number.integer',
      'publicLinkLimitEnabled?': 'boolean',
    }),
    relationships: type({
      app: type({ data: type({ id: 'string', type: "'apps'" }) }),
      'betaTesters?': type({
        'data?': type(type({ id: 'string', type: "'betaTesters'" })).array(),
      }),
      'builds?': type({ 'data?': type(type({ id: 'string', type: "'builds'" })).array() }),
    }),
    type: "'betaGroups'",
  }),
})

export type BetaGroupCreateRequest = typeof BetaGroupCreateRequestSchema.infer

export const BetaInviteTypeSchema = type("'EMAIL' | 'PUBLIC_LINK'")

export type BetaInviteType = typeof BetaInviteTypeSchema.infer

export const BetaTesterSchema = type({
  'attributes?': type({
    'email?': 'string.email',
    'firstName?': 'string',
    'inviteType?': BetaInviteTypeSchema,
    'lastName?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'apps?': type({
      'data?': type(type({ id: 'string', type: "'apps'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'betaGroups?': type({
      'data?': type(type({ id: 'string', type: "'betaGroups'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'builds?': type({
      'data?': type(type({ id: 'string', type: "'builds'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
  }),
  type: "'betaTesters'",
})

export type BetaTester = typeof BetaTesterSchema.infer

export const BetaGroupResponseSchema = type({
  data: BetaGroupSchema,
  'included?': type(type(type(AppSchema).or(BuildSchema)).or(BetaTesterSchema)).array(),
  links: DocumentLinksSchema,
})

export type BetaGroupResponse = typeof BetaGroupResponseSchema.infer

export const BetaGroupUpdateRequestSchema = type({
  data: type({
    'attributes?': type({
      'feedbackEnabled?': 'boolean',
      'name?': 'string',
      'publicLinkEnabled?': 'boolean',
      'publicLinkLimit?': 'number.integer',
      'publicLinkLimitEnabled?': 'boolean',
    }),
    id: 'string',
    type: "'betaGroups'",
  }),
})

export type BetaGroupUpdateRequest = typeof BetaGroupUpdateRequestSchema.infer

export const BetaGroupsResponseSchema = type({
  data: type(BetaGroupSchema).array(),
  'included?': type(type(type(AppSchema).or(BuildSchema)).or(BetaTesterSchema)).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BetaGroupsResponse = typeof BetaGroupsResponseSchema.infer

export const BetaLicenseAgreementResponseSchema = type({
  data: BetaLicenseAgreementSchema,
  'included?': type(AppSchema).array(),
  links: DocumentLinksSchema,
})

export type BetaLicenseAgreementResponse = typeof BetaLicenseAgreementResponseSchema.infer

export const BetaLicenseAgreementUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'agreementText?': 'string' }),
    id: 'string',
    type: "'betaLicenseAgreements'",
  }),
})

export type BetaLicenseAgreementUpdateRequest = typeof BetaLicenseAgreementUpdateRequestSchema.infer

export const BetaLicenseAgreementsResponseSchema = type({
  data: type(BetaLicenseAgreementSchema).array(),
  'included?': type(AppSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BetaLicenseAgreementsResponse = typeof BetaLicenseAgreementsResponseSchema.infer

export const BetaTesterAppsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'apps'" })).array(),
})

export type BetaTesterAppsLinkagesRequest = typeof BetaTesterAppsLinkagesRequestSchema.infer

export const BetaTesterAppsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'apps'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BetaTesterAppsLinkagesResponse = typeof BetaTesterAppsLinkagesResponseSchema.infer

export const BetaTesterBetaGroupsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'betaGroups'" })).array(),
})

export type BetaTesterBetaGroupsLinkagesRequest =
  typeof BetaTesterBetaGroupsLinkagesRequestSchema.infer

export const BetaTesterBetaGroupsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'betaGroups'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BetaTesterBetaGroupsLinkagesResponse =
  typeof BetaTesterBetaGroupsLinkagesResponseSchema.infer

export const BetaTesterBuildsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'builds'" })).array(),
})

export type BetaTesterBuildsLinkagesRequest = typeof BetaTesterBuildsLinkagesRequestSchema.infer

export const BetaTesterBuildsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'builds'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BetaTesterBuildsLinkagesResponse = typeof BetaTesterBuildsLinkagesResponseSchema.infer

export const BetaTesterCreateRequestSchema = type({
  data: type({
    attributes: type({ email: 'string.email', 'firstName?': 'string', 'lastName?': 'string' }),
    'relationships?': type({
      'betaGroups?': type({ 'data?': type(type({ id: 'string', type: "'betaGroups'" })).array() }),
      'builds?': type({ 'data?': type(type({ id: 'string', type: "'builds'" })).array() }),
    }),
    type: "'betaTesters'",
  }),
})

export type BetaTesterCreateRequest = typeof BetaTesterCreateRequestSchema.infer

export const BetaTesterInvitationSchema = type({
  id: 'string',
  links: ResourceLinksSchema,
  type: "'betaTesterInvitations'",
})

export type BetaTesterInvitation = typeof BetaTesterInvitationSchema.infer

export const BetaTesterInvitationCreateRequestSchema = type({
  data: type({
    relationships: type({
      app: type({ data: type({ id: 'string', type: "'apps'" }) }),
      betaTester: type({ data: type({ id: 'string', type: "'betaTesters'" }) }),
    }),
    type: "'betaTesterInvitations'",
  }),
})

export type BetaTesterInvitationCreateRequest = typeof BetaTesterInvitationCreateRequestSchema.infer

export const BetaTesterInvitationResponseSchema = type({
  data: BetaTesterInvitationSchema,
  links: DocumentLinksSchema,
})

export type BetaTesterInvitationResponse = typeof BetaTesterInvitationResponseSchema.infer

export const BetaTesterResponseSchema = type({
  data: BetaTesterSchema,
  'included?': type(type(type(AppSchema).or(BetaGroupSchema)).or(BuildSchema)).array(),
  links: DocumentLinksSchema,
})

export type BetaTesterResponse = typeof BetaTesterResponseSchema.infer

export const BetaTestersResponseSchema = type({
  data: type(BetaTesterSchema).array(),
  'included?': type(type(type(AppSchema).or(BetaGroupSchema)).or(BuildSchema)).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BetaTestersResponse = typeof BetaTestersResponseSchema.infer

export const BuildAppEncryptionDeclarationLinkageRequestSchema = type({
  data: type({ id: 'string', type: "'appEncryptionDeclarations'" }),
})

export type BuildAppEncryptionDeclarationLinkageRequest =
  typeof BuildAppEncryptionDeclarationLinkageRequestSchema.infer

export const BuildAppEncryptionDeclarationLinkageResponseSchema = type({
  data: type({ id: 'string', type: "'appEncryptionDeclarations'" }),
  links: DocumentLinksSchema,
})

export type BuildAppEncryptionDeclarationLinkageResponse =
  typeof BuildAppEncryptionDeclarationLinkageResponseSchema.infer

export const ExternalBetaStateSchema = type(
  "'PROCESSING' | 'PROCESSING_EXCEPTION' | 'MISSING_EXPORT_COMPLIANCE' | 'READY_FOR_BETA_TESTING' | 'IN_BETA_TESTING' | 'EXPIRED' | 'READY_FOR_BETA_SUBMISSION' | 'IN_EXPORT_COMPLIANCE_REVIEW' | 'WAITING_FOR_BETA_REVIEW' | 'IN_BETA_REVIEW' | 'BETA_REJECTED' | 'BETA_APPROVED'",
)

export type ExternalBetaState = typeof ExternalBetaStateSchema.infer

export const InternalBetaStateSchema = type(
  "'PROCESSING' | 'PROCESSING_EXCEPTION' | 'MISSING_EXPORT_COMPLIANCE' | 'READY_FOR_BETA_TESTING' | 'IN_BETA_TESTING' | 'EXPIRED' | 'IN_EXPORT_COMPLIANCE_REVIEW'",
)

export type InternalBetaState = typeof InternalBetaStateSchema.infer

export const BuildBetaDetailSchema = type({
  'attributes?': type({
    'autoNotifyEnabled?': 'boolean',
    'externalBuildState?': ExternalBetaStateSchema,
    'internalBuildState?': InternalBetaStateSchema,
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'build?': type({
      'data?': type({ id: 'string', type: "'builds'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
  }),
  type: "'buildBetaDetails'",
})

export type BuildBetaDetail = typeof BuildBetaDetailSchema.infer

export const BuildBetaDetailResponseSchema = type({
  data: BuildBetaDetailSchema,
  'included?': type(BuildSchema).array(),
  links: DocumentLinksSchema,
})

export type BuildBetaDetailResponse = typeof BuildBetaDetailResponseSchema.infer

export const BuildBetaDetailUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'autoNotifyEnabled?': 'boolean' }),
    id: 'string',
    type: "'buildBetaDetails'",
  }),
})

export type BuildBetaDetailUpdateRequest = typeof BuildBetaDetailUpdateRequestSchema.infer

export const BuildBetaDetailsResponseSchema = type({
  data: type(BuildBetaDetailSchema).array(),
  'included?': type(BuildSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BuildBetaDetailsResponse = typeof BuildBetaDetailsResponseSchema.infer

export const BuildBetaGroupsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'betaGroups'" })).array(),
})

export type BuildBetaGroupsLinkagesRequest = typeof BuildBetaGroupsLinkagesRequestSchema.infer

export const BuildBetaNotificationSchema = type({
  id: 'string',
  links: ResourceLinksSchema,
  type: "'buildBetaNotifications'",
})

export type BuildBetaNotification = typeof BuildBetaNotificationSchema.infer

export const BuildBetaNotificationCreateRequestSchema = type({
  data: type({
    relationships: type({ build: type({ data: type({ id: 'string', type: "'builds'" }) }) }),
    type: "'buildBetaNotifications'",
  }),
})

export type BuildBetaNotificationCreateRequest =
  typeof BuildBetaNotificationCreateRequestSchema.infer

export const BuildBetaNotificationResponseSchema = type({
  data: BuildBetaNotificationSchema,
  links: DocumentLinksSchema,
})

export type BuildBetaNotificationResponse = typeof BuildBetaNotificationResponseSchema.infer

export const IconAssetTypeSchema = type(
  "'APP_STORE' | 'MESSAGES_APP_STORE' | 'WATCH_APP_STORE' | 'TV_OS_HOME_SCREEN' | 'TV_OS_TOP_SHELF'",
)

export type IconAssetType = typeof IconAssetTypeSchema.infer

export const BuildIconSchema = type({
  'attributes?': type({ 'iconAsset?': ImageAssetSchema, 'iconType?': IconAssetTypeSchema }),
  id: 'string',
  links: ResourceLinksSchema,
  type: "'buildIcons'",
})

export type BuildIcon = typeof BuildIconSchema.infer

export const BuildIconsResponseSchema = type({
  data: type(BuildIconSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BuildIconsResponse = typeof BuildIconsResponseSchema.infer

export const BuildIndividualTestersLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
})

export type BuildIndividualTestersLinkagesRequest =
  typeof BuildIndividualTestersLinkagesRequestSchema.infer

export const BuildIndividualTestersLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BuildIndividualTestersLinkagesResponse =
  typeof BuildIndividualTestersLinkagesResponseSchema.infer

export const DiagnosticSignatureSchema = type({
  'attributes?': type({
    'diagnosticType?': "'DISK_WRITES'",
    'signature?': 'string',
    'weight?': 'number',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  type: "'diagnosticSignatures'",
})

export type DiagnosticSignature = typeof DiagnosticSignatureSchema.infer

export const BuildResponseSchema = type({
  data: BuildSchema,
  'included?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(PrereleaseVersionSchema).or(BetaTesterSchema)).or(
                      BetaBuildLocalizationSchema,
                    ),
                  ).or(AppEncryptionDeclarationSchema),
                ).or(BetaAppReviewSubmissionSchema),
              ).or(AppSchema),
            ).or(BuildBetaDetailSchema),
          ).or(AppStoreVersionSchema),
        ).or(BuildIconSchema),
      ).or(PerfPowerMetricSchema),
    ).or(DiagnosticSignatureSchema),
  ).array(),
  links: DocumentLinksSchema,
})

export type BuildResponse = typeof BuildResponseSchema.infer

export const BuildUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'expired?': 'boolean', 'usesNonExemptEncryption?': 'boolean' }),
    id: 'string',
    'relationships?': type({
      'appEncryptionDeclaration?': type({
        'data?': type({ id: 'string', type: "'appEncryptionDeclarations'" }),
      }),
    }),
    type: "'builds'",
  }),
})

export type BuildUpdateRequest = typeof BuildUpdateRequestSchema.infer

export const BuildsResponseSchema = type({
  data: type(BuildSchema).array(),
  'included?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(PrereleaseVersionSchema).or(BetaTesterSchema)).or(
                      BetaBuildLocalizationSchema,
                    ),
                  ).or(AppEncryptionDeclarationSchema),
                ).or(BetaAppReviewSubmissionSchema),
              ).or(AppSchema),
            ).or(BuildBetaDetailSchema),
          ).or(AppStoreVersionSchema),
        ).or(BuildIconSchema),
      ).or(PerfPowerMetricSchema),
    ).or(DiagnosticSignatureSchema),
  ).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BuildsResponse = typeof BuildsResponseSchema.infer

export const BundleIdPlatformSchema = type("'IOS' | 'MAC_OS'")

export type BundleIdPlatform = typeof BundleIdPlatformSchema.infer

export const BundleIdSchema = type({
  'attributes?': type({
    'identifier?': 'string',
    'name?': 'string',
    'platform?': BundleIdPlatformSchema,
    'seedId?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'app?': type({
      'data?': type({ id: 'string', type: "'apps'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'bundleIdCapabilities?': type({
      'data?': type(type({ id: 'string', type: "'bundleIdCapabilities'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'profiles?': type({
      'data?': type(type({ id: 'string', type: "'profiles'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
  }),
  type: "'bundleIds'",
})

export type BundleId = typeof BundleIdSchema.infer

export const CapabilityTypeSchema = type.enumerated(
  'ICLOUD',
  'IN_APP_PURCHASE',
  'GAME_CENTER',
  'PUSH_NOTIFICATIONS',
  'WALLET',
  'INTER_APP_AUDIO',
  'MAPS',
  'ASSOCIATED_DOMAINS',
  'PERSONAL_VPN',
  'APP_GROUPS',
  'HEALTHKIT',
  'HOMEKIT',
  'WIRELESS_ACCESSORY_CONFIGURATION',
  'APPLE_PAY',
  'DATA_PROTECTION',
  'SIRIKIT',
  'NETWORK_EXTENSIONS',
  'MULTIPATH',
  'HOT_SPOT',
  'NFC_TAG_READING',
  'CLASSKIT',
  'AUTOFILL_CREDENTIAL_PROVIDER',
  'ACCESS_WIFI_INFORMATION',
  'NETWORK_CUSTOM_PROTOCOL',
  'COREMEDIA_HLS_LOW_LATENCY',
  'SYSTEM_EXTENSION_INSTALL',
  'USER_MANAGEMENT',
  'APPLE_ID_AUTH',
)

export type CapabilityType = typeof CapabilityTypeSchema.infer

export const CapabilityOptionSchema = type({
  'description?': 'string',
  'enabled?': 'boolean',
  'enabledByDefault?': 'boolean',
  'key?':
    "'XCODE_5' | 'XCODE_6' | 'COMPLETE_PROTECTION' | 'PROTECTED_UNLESS_OPEN' | 'PROTECTED_UNTIL_FIRST_USER_AUTH' | 'PRIMARY_APP_CONSENT'",
  'name?': 'string',
  'supportsWildcard?': 'boolean',
})

export type CapabilityOption = typeof CapabilityOptionSchema.infer

export const CapabilitySettingSchema = type({
  'allowedInstances?': "'ENTRY' | 'SINGLE' | 'MULTIPLE'",
  'description?': 'string',
  'enabledByDefault?': 'boolean',
  'key?': "'ICLOUD_VERSION' | 'DATA_PROTECTION_PERMISSION_LEVEL' | 'APPLE_ID_AUTH_APP_CONSENT'",
  'minInstances?': 'number.integer',
  'name?': 'string',
  'options?': type(CapabilityOptionSchema).array(),
  'visible?': 'boolean',
})

export type CapabilitySetting = typeof CapabilitySettingSchema.infer

export const BundleIdCapabilitySchema = type({
  'attributes?': type({
    'capabilityType?': CapabilityTypeSchema,
    'settings?': type(CapabilitySettingSchema).array(),
  }),
  id: 'string',
  links: ResourceLinksSchema,
  type: "'bundleIdCapabilities'",
})

export type BundleIdCapability = typeof BundleIdCapabilitySchema.infer

export const BundleIdCapabilitiesResponseSchema = type({
  data: type(BundleIdCapabilitySchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BundleIdCapabilitiesResponse = typeof BundleIdCapabilitiesResponseSchema.infer

export const BundleIdCapabilityCreateRequestSchema = type({
  data: type({
    attributes: type({
      capabilityType: CapabilityTypeSchema,
      'settings?': type(CapabilitySettingSchema).array(),
    }),
    relationships: type({ bundleId: type({ data: type({ id: 'string', type: "'bundleIds'" }) }) }),
    type: "'bundleIdCapabilities'",
  }),
})

export type BundleIdCapabilityCreateRequest = typeof BundleIdCapabilityCreateRequestSchema.infer

export const BundleIdCapabilityResponseSchema = type({
  data: BundleIdCapabilitySchema,
  links: DocumentLinksSchema,
})

export type BundleIdCapabilityResponse = typeof BundleIdCapabilityResponseSchema.infer

export const BundleIdCapabilityUpdateRequestSchema = type({
  data: type({
    'attributes?': type({
      'capabilityType?': CapabilityTypeSchema,
      'settings?': type(CapabilitySettingSchema).array(),
    }),
    id: 'string',
    type: "'bundleIdCapabilities'",
  }),
})

export type BundleIdCapabilityUpdateRequest = typeof BundleIdCapabilityUpdateRequestSchema.infer

export const BundleIdCreateRequestSchema = type({
  data: type({
    attributes: type({
      identifier: 'string',
      name: 'string',
      platform: BundleIdPlatformSchema,
      'seedId?': 'string',
    }),
    type: "'bundleIds'",
  }),
})

export type BundleIdCreateRequest = typeof BundleIdCreateRequestSchema.infer

export const ProfileSchema = type({
  'attributes?': type({
    'createdDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'expirationDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'name?': 'string',
    'platform?': BundleIdPlatformSchema,
    'profileContent?': 'string',
    'profileState?': "'ACTIVE' | 'INVALID'",
    'profileType?':
      "'IOS_APP_DEVELOPMENT' | 'IOS_APP_STORE' | 'IOS_APP_ADHOC' | 'IOS_APP_INHOUSE' | 'MAC_APP_DEVELOPMENT' | 'MAC_APP_STORE' | 'MAC_APP_DIRECT' | 'TVOS_APP_DEVELOPMENT' | 'TVOS_APP_STORE' | 'TVOS_APP_ADHOC' | 'TVOS_APP_INHOUSE' | 'MAC_CATALYST_APP_DEVELOPMENT' | 'MAC_CATALYST_APP_STORE' | 'MAC_CATALYST_APP_DIRECT'",
    'uuid?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'bundleId?': type({
      'data?': type({ id: 'string', type: "'bundleIds'" }),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
    }),
    'certificates?': type({
      'data?': type(type({ id: 'string', type: "'certificates'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
    'devices?': type({
      'data?': type(type({ id: 'string', type: "'devices'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
  }),
  type: "'profiles'",
})

export type Profile = typeof ProfileSchema.infer

export const BundleIdResponseSchema = type({
  data: BundleIdSchema,
  'included?': type(type(type(ProfileSchema).or(BundleIdCapabilitySchema)).or(AppSchema)).array(),
  links: DocumentLinksSchema,
})

export type BundleIdResponse = typeof BundleIdResponseSchema.infer

export const BundleIdUpdateRequestSchema = type({
  data: type({ 'attributes?': type({ 'name?': 'string' }), id: 'string', type: "'bundleIds'" }),
})

export type BundleIdUpdateRequest = typeof BundleIdUpdateRequestSchema.infer

export const BundleIdsResponseSchema = type({
  data: type(BundleIdSchema).array(),
  'included?': type(type(type(ProfileSchema).or(BundleIdCapabilitySchema)).or(AppSchema)).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type BundleIdsResponse = typeof BundleIdsResponseSchema.infer

export const CertificateTypeSchema = type(
  "'IOS_DEVELOPMENT' | 'IOS_DISTRIBUTION' | 'MAC_APP_DISTRIBUTION' | 'MAC_INSTALLER_DISTRIBUTION' | 'MAC_APP_DEVELOPMENT' | 'DEVELOPER_ID_KEXT' | 'DEVELOPER_ID_APPLICATION' | 'DEVELOPMENT' | 'DISTRIBUTION'",
)

export type CertificateType = typeof CertificateTypeSchema.infer

export const CertificateSchema = type({
  'attributes?': type({
    'certificateContent?': 'string',
    'certificateType?': CertificateTypeSchema,
    'displayName?': 'string',
    'expirationDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'name?': 'string',
    'platform?': BundleIdPlatformSchema,
    'serialNumber?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  type: "'certificates'",
})

export type Certificate = typeof CertificateSchema.infer

export const CertificateCreateRequestSchema = type({
  data: type({
    attributes: type({ certificateType: CertificateTypeSchema, csrContent: 'string' }),
    type: "'certificates'",
  }),
})

export type CertificateCreateRequest = typeof CertificateCreateRequestSchema.infer

export const CertificateResponseSchema = type({
  data: CertificateSchema,
  links: DocumentLinksSchema,
})

export type CertificateResponse = typeof CertificateResponseSchema.infer

export const CertificatesResponseSchema = type({
  data: type(CertificateSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type CertificatesResponse = typeof CertificatesResponseSchema.infer

export const DeviceSchema = type({
  'attributes?': type({
    'addedDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'deviceClass?': "'APPLE_WATCH' | 'IPAD' | 'IPHONE' | 'IPOD' | 'APPLE_TV' | 'MAC'",
    'model?': 'string',
    'name?': 'string',
    'platform?': BundleIdPlatformSchema,
    'status?': "'ENABLED' | 'DISABLED'",
    'udid?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  type: "'devices'",
})

export type Device = typeof DeviceSchema.infer

export const DeviceCreateRequestSchema = type({
  data: type({
    attributes: type({ name: 'string', platform: BundleIdPlatformSchema, udid: 'string' }),
    type: "'devices'",
  }),
})

export type DeviceCreateRequest = typeof DeviceCreateRequestSchema.infer

export const DeviceResponseSchema = type({ data: DeviceSchema, links: DocumentLinksSchema })

export type DeviceResponse = typeof DeviceResponseSchema.infer

export const DeviceUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'name?': 'string', 'status?': "'ENABLED' | 'DISABLED'" }),
    id: 'string',
    type: "'devices'",
  }),
})

export type DeviceUpdateRequest = typeof DeviceUpdateRequestSchema.infer

export const DevicesResponseSchema = type({
  data: type(DeviceSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type DevicesResponse = typeof DevicesResponseSchema.infer

export const DiagnosticLogSchema = type({
  id: 'string',
  links: ResourceLinksSchema,
  type: "'diagnosticLogs'",
})

export type DiagnosticLog = typeof DiagnosticLogSchema.infer

export const DiagnosticLogsResponseSchema = type({
  data: type(DiagnosticLogSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type DiagnosticLogsResponse = typeof DiagnosticLogsResponseSchema.infer

export const DiagnosticSignaturesResponseSchema = type({
  data: type(DiagnosticSignatureSchema).array(),
  'included?': type(DiagnosticLogSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type DiagnosticSignaturesResponse = typeof DiagnosticSignaturesResponseSchema.infer

export const EndUserLicenseAgreementCreateRequestSchema = type({
  data: type({
    attributes: type({ agreementText: 'string' }),
    relationships: type({
      app: type({ data: type({ id: 'string', type: "'apps'" }) }),
      territories: type({ data: type(type({ id: 'string', type: "'territories'" })).array() }),
    }),
    type: "'endUserLicenseAgreements'",
  }),
})

export type EndUserLicenseAgreementCreateRequest =
  typeof EndUserLicenseAgreementCreateRequestSchema.infer

export const EndUserLicenseAgreementResponseSchema = type({
  data: EndUserLicenseAgreementSchema,
  'included?': type(TerritorySchema).array(),
  links: DocumentLinksSchema,
})

export type EndUserLicenseAgreementResponse = typeof EndUserLicenseAgreementResponseSchema.infer

export const EndUserLicenseAgreementUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'agreementText?': 'string' }),
    id: 'string',
    'relationships?': type({
      'territories?': type({
        'data?': type(type({ id: 'string', type: "'territories'" })).array(),
      }),
    }),
    type: "'endUserLicenseAgreements'",
  }),
})

export type EndUserLicenseAgreementUpdateRequest =
  typeof EndUserLicenseAgreementUpdateRequestSchema.infer

export const ErrorResponseSchema = type({
  'errors?': type(
    type({
      code: 'string',
      detail: 'string',
      'id?': 'string',
      'source?': type(type({ 'pointer?': 'string' })).or(type({ 'parameter?': 'string' })),
      status: 'string',
      title: 'string',
    }),
  ).array(),
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'gameCenterEnabledVersions'" })).array(),
})

export type GameCenterEnabledVersionCompatibleVersionsLinkagesRequest =
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema.infer

export const GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'gameCenterEnabledVersions'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type GameCenterEnabledVersionCompatibleVersionsLinkagesResponse =
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema.infer

export const GameCenterEnabledVersionsResponseSchema = type({
  data: type(GameCenterEnabledVersionSchema).array(),
  'included?': type(GameCenterEnabledVersionSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type GameCenterEnabledVersionsResponse = typeof GameCenterEnabledVersionsResponseSchema.infer

export const IdfaDeclarationCreateRequestSchema = type({
  data: type({
    attributes: type({
      attributesActionWithPreviousAd: 'boolean',
      attributesAppInstallationToPreviousAd: 'boolean',
      honorsLimitedAdTracking: 'boolean',
      servesAds: 'boolean',
    }),
    relationships: type({
      appStoreVersion: type({ data: type({ id: 'string', type: "'appStoreVersions'" }) }),
    }),
    type: "'idfaDeclarations'",
  }),
})

export type IdfaDeclarationCreateRequest = typeof IdfaDeclarationCreateRequestSchema.infer

export const IdfaDeclarationResponseSchema = type({
  data: IdfaDeclarationSchema,
  links: DocumentLinksSchema,
})

export type IdfaDeclarationResponse = typeof IdfaDeclarationResponseSchema.infer

export const IdfaDeclarationUpdateRequestSchema = type({
  data: type({
    'attributes?': type({
      'attributesActionWithPreviousAd?': 'boolean',
      'attributesAppInstallationToPreviousAd?': 'boolean',
      'honorsLimitedAdTracking?': 'boolean',
      'servesAds?': 'boolean',
    }),
    id: 'string',
    type: "'idfaDeclarations'",
  }),
})

export type IdfaDeclarationUpdateRequest = typeof IdfaDeclarationUpdateRequestSchema.infer

export const InAppPurchaseResponseSchema = type({
  data: InAppPurchaseSchema,
  links: DocumentLinksSchema,
})

export type InAppPurchaseResponse = typeof InAppPurchaseResponseSchema.infer

export const InAppPurchasesResponseSchema = type({
  data: type(InAppPurchaseSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type InAppPurchasesResponse = typeof InAppPurchasesResponseSchema.infer

export const PerfPowerMetricsResponseSchema = type({
  data: type(PerfPowerMetricSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type PerfPowerMetricsResponse = typeof PerfPowerMetricsResponseSchema.infer

export const PreReleaseVersionsResponseSchema = type({
  data: type(PrereleaseVersionSchema).array(),
  'included?': type(type(BuildSchema).or(AppSchema)).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type PreReleaseVersionsResponse = typeof PreReleaseVersionsResponseSchema.infer

export const PrereleaseVersionResponseSchema = type({
  data: PrereleaseVersionSchema,
  'included?': type(type(BuildSchema).or(AppSchema)).array(),
  links: DocumentLinksSchema,
})

export type PrereleaseVersionResponse = typeof PrereleaseVersionResponseSchema.infer

export const ProfileCreateRequestSchema = type({
  data: type({
    attributes: type({
      name: 'string',
      profileType:
        "'IOS_APP_DEVELOPMENT' | 'IOS_APP_STORE' | 'IOS_APP_ADHOC' | 'IOS_APP_INHOUSE' | 'MAC_APP_DEVELOPMENT' | 'MAC_APP_STORE' | 'MAC_APP_DIRECT' | 'TVOS_APP_DEVELOPMENT' | 'TVOS_APP_STORE' | 'TVOS_APP_ADHOC' | 'TVOS_APP_INHOUSE' | 'MAC_CATALYST_APP_DEVELOPMENT' | 'MAC_CATALYST_APP_STORE' | 'MAC_CATALYST_APP_DIRECT'",
    }),
    relationships: type({
      bundleId: type({ data: type({ id: 'string', type: "'bundleIds'" }) }),
      certificates: type({ data: type(type({ id: 'string', type: "'certificates'" })).array() }),
      'devices?': type({ 'data?': type(type({ id: 'string', type: "'devices'" })).array() }),
    }),
    type: "'profiles'",
  }),
})

export type ProfileCreateRequest = typeof ProfileCreateRequestSchema.infer

export const ProfileResponseSchema = type({
  data: ProfileSchema,
  'included?': type(type(type(BundleIdSchema).or(DeviceSchema)).or(CertificateSchema)).array(),
  links: DocumentLinksSchema,
})

export type ProfileResponse = typeof ProfileResponseSchema.infer

export const ProfilesResponseSchema = type({
  data: type(ProfileSchema).array(),
  'included?': type(type(type(BundleIdSchema).or(DeviceSchema)).or(CertificateSchema)).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type ProfilesResponse = typeof ProfilesResponseSchema.infer

export const RoutingAppCoverageCreateRequestSchema = type({
  data: type({
    attributes: type({ fileName: 'string', fileSize: 'number.integer' }),
    relationships: type({
      appStoreVersion: type({ data: type({ id: 'string', type: "'appStoreVersions'" }) }),
    }),
    type: "'routingAppCoverages'",
  }),
})

export type RoutingAppCoverageCreateRequest = typeof RoutingAppCoverageCreateRequestSchema.infer

export const RoutingAppCoverageResponseSchema = type({
  data: RoutingAppCoverageSchema,
  links: DocumentLinksSchema,
})

export type RoutingAppCoverageResponse = typeof RoutingAppCoverageResponseSchema.infer

export const RoutingAppCoverageUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'sourceFileChecksum?': 'string', 'uploaded?': 'boolean' }),
    id: 'string',
    type: "'routingAppCoverages'",
  }),
})

export type RoutingAppCoverageUpdateRequest = typeof RoutingAppCoverageUpdateRequestSchema.infer

export const TerritoriesResponseSchema = type({
  data: type(TerritorySchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type TerritoriesResponse = typeof TerritoriesResponseSchema.infer

export const TerritoryResponseSchema = type({ data: TerritorySchema, links: DocumentLinksSchema })

export type TerritoryResponse = typeof TerritoryResponseSchema.infer

export const UserRoleSchema = type(
  "'ADMIN' | 'FINANCE' | 'TECHNICAL' | 'ACCOUNT_HOLDER' | 'READ_ONLY' | 'SALES' | 'MARKETING' | 'APP_MANAGER' | 'DEVELOPER' | 'ACCESS_TO_REPORTS' | 'CUSTOMER_SUPPORT' | 'CREATE_APPS' | 'CLOUD_MANAGED_DEVELOPER_ID' | 'CLOUD_MANAGED_APP_DISTRIBUTION'",
)

export type UserRole = typeof UserRoleSchema.infer

export const UserSchema = type({
  'attributes?': type({
    'allAppsVisible?': 'boolean',
    'firstName?': 'string',
    'lastName?': 'string',
    'provisioningAllowed?': 'boolean',
    'roles?': type(UserRoleSchema).array(),
    'username?': 'string',
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'visibleApps?': type({
      'data?': type(type({ id: 'string', type: "'apps'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
  }),
  type: "'users'",
})

export type User = typeof UserSchema.infer

export const UserInvitationSchema = type({
  'attributes?': type({
    'allAppsVisible?': 'boolean',
    'email?': 'string.email',
    'expirationDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'firstName?': 'string',
    'lastName?': 'string',
    'provisioningAllowed?': 'boolean',
    'roles?': type(UserRoleSchema).array(),
  }),
  id: 'string',
  links: ResourceLinksSchema,
  'relationships?': type({
    'visibleApps?': type({
      'data?': type(type({ id: 'string', type: "'apps'" })).array(),
      'links?': type({ 'related?': 'string', 'self?': 'string' }),
      'meta?': PagingInformationSchema,
    }),
  }),
  type: "'userInvitations'",
})

export type UserInvitation = typeof UserInvitationSchema.infer

export const UserInvitationCreateRequestSchema = type({
  data: type({
    attributes: type({
      'allAppsVisible?': 'boolean',
      email: 'string.email',
      firstName: 'string',
      lastName: 'string',
      'provisioningAllowed?': 'boolean',
      roles: type(UserRoleSchema).array(),
    }),
    'relationships?': type({
      'visibleApps?': type({ 'data?': type(type({ id: 'string', type: "'apps'" })).array() }),
    }),
    type: "'userInvitations'",
  }),
})

export type UserInvitationCreateRequest = typeof UserInvitationCreateRequestSchema.infer

export const UserInvitationResponseSchema = type({
  data: UserInvitationSchema,
  'included?': type(AppSchema).array(),
  links: DocumentLinksSchema,
})

export type UserInvitationResponse = typeof UserInvitationResponseSchema.infer

export const UserInvitationsResponseSchema = type({
  data: type(UserInvitationSchema).array(),
  'included?': type(AppSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type UserInvitationsResponse = typeof UserInvitationsResponseSchema.infer

export const UserResponseSchema = type({
  data: UserSchema,
  'included?': type(AppSchema).array(),
  links: DocumentLinksSchema,
})

export type UserResponse = typeof UserResponseSchema.infer

export const UserUpdateRequestSchema = type({
  data: type({
    'attributes?': type({
      'allAppsVisible?': 'boolean',
      'provisioningAllowed?': 'boolean',
      'roles?': type(UserRoleSchema).array(),
    }),
    id: 'string',
    'relationships?': type({
      'visibleApps?': type({ 'data?': type(type({ id: 'string', type: "'apps'" })).array() }),
    }),
    type: "'users'",
  }),
})

export type UserUpdateRequest = typeof UserUpdateRequestSchema.infer

export const UserVisibleAppsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'apps'" })).array(),
})

export type UserVisibleAppsLinkagesRequest = typeof UserVisibleAppsLinkagesRequestSchema.infer

export const UserVisibleAppsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'apps'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type UserVisibleAppsLinkagesResponse = typeof UserVisibleAppsLinkagesResponseSchema.infer

export const UsersResponseSchema = type({
  data: type(UserSchema).array(),
  'included?': type(AppSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
})

export type UsersResponse = typeof UsersResponseSchema.infer

export const ItcBearerTokenSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const patchV1AgeRatingDeclarationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AgeRatingDeclarationUpdateRequestSchema['~standard'] },
  response: { '~standard': AgeRatingDeclarationResponseSchema['~standard'] },
})

export const getV1AppCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[platforms]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
      ),
      'exists[parent]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fields[appCategories]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'parent' | 'platforms' | 'subcategories'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'parent' | 'subcategories'").array(),
      ),
      'limit[subcategories]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': AppCategoriesResponseSchema['~standard'] },
})

export const getV1AppCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appCategories]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'parent' | 'platforms' | 'subcategories'").array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'parent' | 'subcategories'").array(),
      ),
      'limit[subcategories]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': AppCategoryResponseSchema['~standard'] },
})

export const getV1AppCategoriesIdParentHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appCategories]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'parent' | 'platforms' | 'subcategories'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppCategoryResponseSchema['~standard'] },
})

export const getV1AppCategoriesIdSubcategoriesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appCategories]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'parent' | 'platforms' | 'subcategories'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': AppCategoriesResponseSchema['~standard'] },
})

export const getV1AppEncryptionDeclarationsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[platform]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
      ),
      'filter[app]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[builds]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fields[appEncryptionDeclarations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'app'[]"),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppEncryptionDeclarationsResponseSchema['~standard'] },
})

export const getV1AppEncryptionDeclarationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appEncryptionDeclarations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
        ).array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'app'[]"),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppEncryptionDeclarationResponseSchema['~standard'] },
})

export const getV1AppEncryptionDeclarationsIdAppHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppResponseSchema['~standard'] },
})

export const postV1AppEncryptionDeclarationsIdRelationshipsBuildsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppEncryptionDeclarationBuildsLinkagesRequestSchema['~standard'] },
})

export const postV1AppInfoLocalizationsHandler = defineHandler({
  json: { '~standard': AppInfoLocalizationCreateRequestSchema['~standard'] },
  response: { '~standard': AppInfoLocalizationResponseSchema['~standard'] },
})

export const getV1AppInfoLocalizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appInfoLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
        ).array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'appInfo'[]"),
    })['~standard'],
  },
  response: { '~standard': AppInfoLocalizationResponseSchema['~standard'] },
})

export const deleteV1AppInfoLocalizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1AppInfoLocalizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppInfoLocalizationUpdateRequestSchema['~standard'] },
  response: { '~standard': AppInfoLocalizationResponseSchema['~standard'] },
})

export const getV1AppInfosIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appInfos]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
        ).array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
        ).array(),
      ),
      'fields[ageRatingDeclarations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'alcoholTobaccoOrDrugUseOrReferences',
            'contests',
            'gambling',
            'gamblingAndContests',
            'gamblingSimulated',
            'horrorOrFearThemes',
            'kidsAgeBand',
            'matureOrSuggestiveThemes',
            'medicalOrTreatmentInformation',
            'profanityOrCrudeHumor',
            'seventeenPlus',
            'sexualContentGraphicAndNudity',
            'sexualContentOrNudity',
            'unrestrictedWebAccess',
            'violenceCartoonOrFantasy',
            'violenceRealistic',
            'violenceRealisticProlongedGraphicOrSadistic',
          ),
        ).array(),
      ),
      'fields[appCategories]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'parent' | 'platforms' | 'subcategories'").array(),
      ),
      'fields[appInfoLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
        ).array(),
      ),
      'limit[appInfoLocalizations]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': AppInfoResponseSchema['~standard'] },
})

export const patchV1AppInfosIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppInfoUpdateRequestSchema['~standard'] },
  response: { '~standard': AppInfoResponseSchema['~standard'] },
})

export const getV1AppInfosIdAgeRatingDeclarationHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[ageRatingDeclarations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'alcoholTobaccoOrDrugUseOrReferences',
            'contests',
            'gambling',
            'gamblingAndContests',
            'gamblingSimulated',
            'horrorOrFearThemes',
            'kidsAgeBand',
            'matureOrSuggestiveThemes',
            'medicalOrTreatmentInformation',
            'profanityOrCrudeHumor',
            'seventeenPlus',
            'sexualContentGraphicAndNudity',
            'sexualContentOrNudity',
            'unrestrictedWebAccess',
            'violenceCartoonOrFantasy',
            'violenceRealistic',
            'violenceRealisticProlongedGraphicOrSadistic',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AgeRatingDeclarationResponseSchema['~standard'] },
})

export const getV1AppInfosIdAppInfoLocalizationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter[locale]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fields[appInfos]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
        ).array(),
      ),
      'fields[appInfoLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'appInfo'[]"),
    })['~standard'],
  },
  response: { '~standard': AppInfoLocalizationsResponseSchema['~standard'] },
})

export const getV1AppInfosIdPrimaryCategoryHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appCategories]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'parent' | 'platforms' | 'subcategories'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppCategoryResponseSchema['~standard'] },
})

export const getV1AppInfosIdPrimarySubcategoryOneHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appCategories]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'parent' | 'platforms' | 'subcategories'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppCategoryResponseSchema['~standard'] },
})

export const getV1AppInfosIdPrimarySubcategoryTwoHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appCategories]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'parent' | 'platforms' | 'subcategories'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppCategoryResponseSchema['~standard'] },
})

export const getV1AppInfosIdSecondaryCategoryHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appCategories]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'parent' | 'platforms' | 'subcategories'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppCategoryResponseSchema['~standard'] },
})

export const getV1AppInfosIdSecondarySubcategoryOneHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appCategories]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'parent' | 'platforms' | 'subcategories'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppCategoryResponseSchema['~standard'] },
})

export const getV1AppInfosIdSecondarySubcategoryTwoHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appCategories]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'parent' | 'platforms' | 'subcategories'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppCategoryResponseSchema['~standard'] },
})

export const postV1AppPreOrdersHandler = defineHandler({
  json: { '~standard': AppPreOrderCreateRequestSchema['~standard'] },
  response: { '~standard': AppPreOrderResponseSchema['~standard'] },
})

export const getV1AppPreOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appPreOrders]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'app'[]"),
    })['~standard'],
  },
  response: { '~standard': AppPreOrderResponseSchema['~standard'] },
})

export const deleteV1AppPreOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1AppPreOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppPreOrderUpdateRequestSchema['~standard'] },
  response: { '~standard': AppPreOrderResponseSchema['~standard'] },
})

export const postV1AppPreviewSetsHandler = defineHandler({
  json: { '~standard': AppPreviewSetCreateRequestSchema['~standard'] },
  response: { '~standard': AppPreviewSetResponseSchema['~standard'] },
})

export const getV1AppPreviewSetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appPreviewSets]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appPreviews' | 'appStoreVersionLocalization' | 'previewType'").array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appPreviews' | 'appStoreVersionLocalization'").array(),
      ),
      'fields[appPreviews]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
        ).array(),
      ),
      'limit[appPreviews]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': AppPreviewSetResponseSchema['~standard'] },
})

export const deleteV1AppPreviewSetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV1AppPreviewSetsIdAppPreviewsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appPreviews]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
        ).array(),
      ),
      'fields[appPreviewSets]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appPreviews' | 'appStoreVersionLocalization' | 'previewType'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'appPreviewSet'[]"),
    })['~standard'],
  },
  response: { '~standard': AppPreviewsResponseSchema['~standard'] },
})

export const getV1AppPreviewSetsIdRelationshipsAppPreviewsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': AppPreviewSetAppPreviewsLinkagesResponseSchema['~standard'] },
})

export const patchV1AppPreviewSetsIdRelationshipsAppPreviewsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppPreviewSetAppPreviewsLinkagesRequestSchema['~standard'] },
})

export const postV1AppPreviewsHandler = defineHandler({
  json: { '~standard': AppPreviewCreateRequestSchema['~standard'] },
  response: { '~standard': AppPreviewResponseSchema['~standard'] },
})

export const getV1AppPreviewsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appPreviews]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
        ).array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'appPreviewSet'[]"),
    })['~standard'],
  },
  response: { '~standard': AppPreviewResponseSchema['~standard'] },
})

export const deleteV1AppPreviewsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1AppPreviewsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppPreviewUpdateRequestSchema['~standard'] },
  response: { '~standard': AppPreviewResponseSchema['~standard'] },
})

export const getV1AppPricePointsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[priceTier]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[territory]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fields[appPricePoints]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'priceTier' | 'territory'").array(),
      ),
      'fields[territories]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'currency'[]"),
    })['~standard'],
  },
  response: { '~standard': AppPricePointsResponseSchema['~standard'] },
})

export const getV1AppPricePointsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appPricePoints]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'priceTier' | 'territory'").array(),
      ),
      'fields[territories]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'currency'[]"),
    })['~standard'],
  },
  response: { '~standard': AppPricePointResponseSchema['~standard'] },
})

export const getV1AppPricePointsIdTerritoryHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[territories]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'currency'[]"),
    })['~standard'],
  },
  response: { '~standard': TerritoryResponseSchema['~standard'] },
})

export const getV1AppPriceTiersHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[id]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fields[appPriceTiers]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'pricePoints'[]"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'pricePoints'[]"),
      'fields[appPricePoints]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
      ),
      'limit[pricePoints]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': AppPriceTiersResponseSchema['~standard'] },
})

export const getV1AppPriceTiersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appPriceTiers]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'pricePoints'[]"),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'pricePoints'[]"),
      'fields[appPricePoints]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
      ),
      'limit[pricePoints]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': AppPriceTierResponseSchema['~standard'] },
})

export const getV1AppPriceTiersIdPricePointsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appPricePoints]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'customerPrice' | 'priceTier' | 'proceeds' | 'territory'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': AppPricePointsResponseSchema['~standard'] },
})

export const getV1AppPricesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appPrices]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'priceTier'").array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'priceTier'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppPriceResponseSchema['~standard'] },
})

export const postV1AppScreenshotSetsHandler = defineHandler({
  json: { '~standard': AppScreenshotSetCreateRequestSchema['~standard'] },
  response: { '~standard': AppScreenshotSetResponseSchema['~standard'] },
})

export const getV1AppScreenshotSetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appScreenshotSets]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'").array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appScreenshots' | 'appStoreVersionLocalization'").array(),
      ),
      'fields[appScreenshots]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
      ),
      'limit[appScreenshots]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': AppScreenshotSetResponseSchema['~standard'] },
})

export const deleteV1AppScreenshotSetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV1AppScreenshotSetsIdAppScreenshotsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appScreenshotSets]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'").array(),
      ),
      'fields[appScreenshots]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'appScreenshotSet'[]"),
    })['~standard'],
  },
  response: { '~standard': AppScreenshotsResponseSchema['~standard'] },
})

export const getV1AppScreenshotSetsIdRelationshipsAppScreenshotsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': AppScreenshotSetAppScreenshotsLinkagesResponseSchema['~standard'] },
})

export const patchV1AppScreenshotSetsIdRelationshipsAppScreenshotsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppScreenshotSetAppScreenshotsLinkagesRequestSchema['~standard'] },
})

export const postV1AppScreenshotsHandler = defineHandler({
  json: { '~standard': AppScreenshotCreateRequestSchema['~standard'] },
  response: { '~standard': AppScreenshotResponseSchema['~standard'] },
})

export const getV1AppScreenshotsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appScreenshots]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'appScreenshotSet'[]"),
    })['~standard'],
  },
  response: { '~standard': AppScreenshotResponseSchema['~standard'] },
})

export const deleteV1AppScreenshotsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1AppScreenshotsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppScreenshotUpdateRequestSchema['~standard'] },
  response: { '~standard': AppScreenshotResponseSchema['~standard'] },
})

export const postV1AppStoreReviewAttachmentsHandler = defineHandler({
  json: { '~standard': AppStoreReviewAttachmentCreateRequestSchema['~standard'] },
  response: { '~standard': AppStoreReviewAttachmentResponseSchema['~standard'] },
})

export const getV1AppStoreReviewAttachmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appStoreReviewAttachments]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'appStoreReviewDetail'[]"),
    })['~standard'],
  },
  response: { '~standard': AppStoreReviewAttachmentResponseSchema['~standard'] },
})

export const deleteV1AppStoreReviewAttachmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1AppStoreReviewAttachmentsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppStoreReviewAttachmentUpdateRequestSchema['~standard'] },
  response: { '~standard': AppStoreReviewAttachmentResponseSchema['~standard'] },
})

export const postV1AppStoreReviewDetailsHandler = defineHandler({
  json: { '~standard': AppStoreReviewDetailCreateRequestSchema['~standard'] },
  response: { '~standard': AppStoreReviewDetailResponseSchema['~standard'] },
})

export const getV1AppStoreReviewDetailsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appStoreReviewDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appStoreReviewAttachments' | 'appStoreVersion'").array(),
      ),
      'fields[appStoreReviewAttachments]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
      ),
      'limit[appStoreReviewAttachments]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': AppStoreReviewDetailResponseSchema['~standard'] },
})

export const patchV1AppStoreReviewDetailsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppStoreReviewDetailUpdateRequestSchema['~standard'] },
  response: { '~standard': AppStoreReviewDetailResponseSchema['~standard'] },
})

export const getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appStoreReviewDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
      ),
      'fields[appStoreReviewAttachments]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'appStoreReviewDetail'[]"),
    })['~standard'],
  },
  response: { '~standard': AppStoreReviewAttachmentsResponseSchema['~standard'] },
})

export const postV1AppStoreVersionLocalizationsHandler = defineHandler({
  json: { '~standard': AppStoreVersionLocalizationCreateRequestSchema['~standard'] },
  response: { '~standard': AppStoreVersionLocalizationResponseSchema['~standard'] },
})

export const getV1AppStoreVersionLocalizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
        ).array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion'").array(),
      ),
      'fields[appScreenshotSets]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'").array(),
      ),
      'fields[appPreviewSets]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appPreviews' | 'appStoreVersionLocalization' | 'previewType'").array(),
      ),
      'limit[appPreviewSets]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[appScreenshotSets]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': AppStoreVersionLocalizationResponseSchema['~standard'] },
})

export const deleteV1AppStoreVersionLocalizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1AppStoreVersionLocalizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppStoreVersionLocalizationUpdateRequestSchema['~standard'] },
  response: { '~standard': AppStoreVersionLocalizationResponseSchema['~standard'] },
})

export const getV1AppStoreVersionLocalizationsIdAppPreviewSetsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter[previewType]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'IPHONE_65' | 'IPHONE_58' | 'IPHONE_55' | 'IPHONE_47' | 'IPHONE_40' | 'IPHONE_35' | 'IPAD_PRO_3GEN_129' | 'IPAD_PRO_3GEN_11' | 'IPAD_PRO_129' | 'IPAD_105' | 'IPAD_97' | 'DESKTOP' | 'WATCH_SERIES_4' | 'WATCH_SERIES_3' | 'APPLE_TV'",
        ).array(),
      ),
      'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
        ).array(),
      ),
      'fields[appPreviews]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appPreviewSet' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'mimeType' | 'previewFrameTimeCode' | 'previewImage' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded' | 'videoUrl'",
        ).array(),
      ),
      'fields[appPreviewSets]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appPreviews' | 'appStoreVersionLocalization' | 'previewType'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appPreviews' | 'appStoreVersionLocalization'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppPreviewSetsResponseSchema['~standard'] },
})

export const getV1AppStoreVersionLocalizationsIdAppScreenshotSetsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter[screenshotDisplayType]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'APP_IPHONE_65',
            'APP_IPHONE_58',
            'APP_IPHONE_55',
            'APP_IPHONE_47',
            'APP_IPHONE_40',
            'APP_IPHONE_35',
            'APP_IPAD_PRO_3GEN_129',
            'APP_IPAD_PRO_3GEN_11',
            'APP_IPAD_PRO_129',
            'APP_IPAD_105',
            'APP_IPAD_97',
            'APP_DESKTOP',
            'APP_WATCH_SERIES_4',
            'APP_WATCH_SERIES_3',
            'APP_APPLE_TV',
            'IMESSAGE_APP_IPHONE_65',
            'IMESSAGE_APP_IPHONE_58',
            'IMESSAGE_APP_IPHONE_55',
            'IMESSAGE_APP_IPHONE_47',
            'IMESSAGE_APP_IPHONE_40',
            'IMESSAGE_APP_IPAD_PRO_3GEN_129',
            'IMESSAGE_APP_IPAD_PRO_3GEN_11',
            'IMESSAGE_APP_IPAD_PRO_129',
            'IMESSAGE_APP_IPAD_105',
            'IMESSAGE_APP_IPAD_97',
          ),
        ).array(),
      ),
      'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
        ).array(),
      ),
      'fields[appScreenshotSets]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appScreenshots' | 'appStoreVersionLocalization' | 'screenshotDisplayType'").array(),
      ),
      'fields[appScreenshots]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appScreenshotSet' | 'assetDeliveryState' | 'assetToken' | 'assetType' | 'fileName' | 'fileSize' | 'imageAsset' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appScreenshots' | 'appStoreVersionLocalization'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppScreenshotSetsResponseSchema['~standard'] },
})

export const postV1AppStoreVersionPhasedReleasesHandler = defineHandler({
  json: { '~standard': AppStoreVersionPhasedReleaseCreateRequestSchema['~standard'] },
  response: { '~standard': AppStoreVersionPhasedReleaseResponseSchema['~standard'] },
})

export const deleteV1AppStoreVersionPhasedReleasesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1AppStoreVersionPhasedReleasesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppStoreVersionPhasedReleaseUpdateRequestSchema['~standard'] },
  response: { '~standard': AppStoreVersionPhasedReleaseResponseSchema['~standard'] },
})

export const postV1AppStoreVersionSubmissionsHandler = defineHandler({
  json: { '~standard': AppStoreVersionSubmissionCreateRequestSchema['~standard'] },
  response: { '~standard': AppStoreVersionSubmissionResponseSchema['~standard'] },
})

export const deleteV1AppStoreVersionSubmissionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV1AppStoreVersionsHandler = defineHandler({
  json: { '~standard': AppStoreVersionCreateRequestSchema['~standard'] },
  response: { '~standard': AppStoreVersionResponseSchema['~standard'] },
})

export const getV1AppStoreVersionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appStoreVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'ageRatingDeclaration' | 'app' | 'appStoreReviewDetail' | 'appStoreVersionLocalizations' | 'appStoreVersionPhasedRelease' | 'appStoreVersionSubmission' | 'build' | 'idfaDeclaration' | 'routingAppCoverage'",
        ).array(),
      ),
      'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
        ).array(),
      ),
      'fields[idfaDeclarations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreVersion' | 'attributesActionWithPreviousAd' | 'attributesAppInstallationToPreviousAd' | 'honorsLimitedAdTracking' | 'servesAds'",
        ).array(),
      ),
      'fields[routingAppCoverages]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
      ),
      'fields[appStoreVersionPhasedReleases]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreVersion' | 'currentDayNumber' | 'phasedReleaseState' | 'startDate' | 'totalPauseDuration'",
        ).array(),
      ),
      'fields[ageRatingDeclarations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'alcoholTobaccoOrDrugUseOrReferences' | 'gamblingAndContests' | 'gamblingSimulated' | 'horrorOrFearThemes' | 'kidsAgeBand' | 'matureOrSuggestiveThemes' | 'medicalOrTreatmentInformation' | 'profanityOrCrudeHumor' | 'sexualContentGraphicAndNudity' | 'sexualContentOrNudity' | 'unrestrictedWebAccess' | 'violenceCartoonOrFantasy' | 'violenceRealistic' | 'violenceRealisticProlongedGraphicOrSadistic'",
        ).array(),
      ),
      'fields[appStoreReviewDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
      ),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'fields[appStoreVersionSubmissions]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'appStoreVersion'[]"),
      'limit[appStoreVersionLocalizations]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': AppStoreVersionResponseSchema['~standard'] },
})

export const deleteV1AppStoreVersionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1AppStoreVersionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppStoreVersionUpdateRequestSchema['~standard'] },
  response: { '~standard': AppStoreVersionResponseSchema['~standard'] },
})

export const getV1AppStoreVersionsIdAgeRatingDeclarationHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[ageRatingDeclarations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'alcoholTobaccoOrDrugUseOrReferences' | 'gamblingAndContests' | 'gamblingSimulated' | 'horrorOrFearThemes' | 'kidsAgeBand' | 'matureOrSuggestiveThemes' | 'medicalOrTreatmentInformation' | 'profanityOrCrudeHumor' | 'sexualContentGraphicAndNudity' | 'sexualContentOrNudity' | 'unrestrictedWebAccess' | 'violenceCartoonOrFantasy' | 'violenceRealistic' | 'violenceRealisticProlongedGraphicOrSadistic'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AgeRatingDeclarationResponseSchema['~standard'] },
})

export const getV1AppStoreVersionsIdAppStoreReviewDetailHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appStoreReviewDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
      ),
      'fields[appStoreVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
      ),
      'fields[appStoreReviewAttachments]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreReviewDetail' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'appStoreReviewAttachments' | 'appStoreVersion'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppStoreReviewDetailResponseSchema['~standard'] },
})

export const getV1AppStoreVersionsIdAppStoreVersionLocalizationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': AppStoreVersionLocalizationsResponseSchema['~standard'] },
})

export const getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appStoreVersionPhasedReleases]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreVersion' | 'currentDayNumber' | 'phasedReleaseState' | 'startDate' | 'totalPauseDuration'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppStoreVersionPhasedReleaseResponseSchema['~standard'] },
})

export const getV1AppStoreVersionsIdAppStoreVersionSubmissionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appStoreVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
      ),
      'fields[appStoreVersionSubmissions]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'appStoreVersion'[]"),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'appStoreVersion'[]"),
    })['~standard'],
  },
  response: { '~standard': AppStoreVersionSubmissionResponseSchema['~standard'] },
})

export const getV1AppStoreVersionsIdBuildHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BuildResponseSchema['~standard'] },
})

export const getV1AppStoreVersionsIdIdfaDeclarationHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[idfaDeclarations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreVersion' | 'attributesActionWithPreviousAd' | 'attributesAppInstallationToPreviousAd' | 'honorsLimitedAdTracking' | 'servesAds'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': IdfaDeclarationResponseSchema['~standard'] },
})

export const getV1AppStoreVersionsIdRelationshipsBuildHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AppStoreVersionBuildLinkageResponseSchema['~standard'] },
})

export const patchV1AppStoreVersionsIdRelationshipsBuildHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppStoreVersionBuildLinkageRequestSchema['~standard'] },
})

export const getV1AppStoreVersionsIdRoutingAppCoverageHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[routingAppCoverages]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': RoutingAppCoverageResponseSchema['~standard'] },
})

export const getV1AppsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[appStoreVersions.appStoreState]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'DEVELOPER_REMOVED_FROM_SALE',
            'DEVELOPER_REJECTED',
            'IN_REVIEW',
            'INVALID_BINARY',
            'METADATA_REJECTED',
            'PENDING_APPLE_RELEASE',
            'PENDING_CONTRACT',
            'PENDING_DEVELOPER_RELEASE',
            'PREPARE_FOR_SUBMISSION',
            'PREORDER_READY_FOR_SALE',
            'PROCESSING_FOR_APP_STORE',
            'READY_FOR_SALE',
            'REJECTED',
            'REMOVED_FROM_SALE',
            'WAITING_FOR_EXPORT_COMPLIANCE',
            'WAITING_FOR_REVIEW',
            'REPLACED_WITH_NEW_VERSION',
          ),
        ).array(),
      ),
      'filter[appStoreVersions.platform]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
      ),
      'filter[bundleId]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[name]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[sku]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[appStoreVersions]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[id]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exists[gameCenterEnabledVersions]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'bundleId' | '-bundleId' | 'name' | '-name' | 'sku' | '-sku'").array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appInfos' | 'appStoreVersions' | 'availableTerritories' | 'betaAppLocalizations' | 'betaAppReviewDetail' | 'betaGroups' | 'betaLicenseAgreement' | 'builds' | 'endUserLicenseAgreement' | 'gameCenterEnabledVersions' | 'inAppPurchases' | 'preOrder' | 'preReleaseVersions' | 'prices'",
        ).array(),
      ),
      'fields[betaGroups]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
      ),
      'fields[perfPowerMetrics]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'deviceType' | 'metricType' | 'platform'").array(),
      ),
      'fields[appInfos]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
        ).array(),
      ),
      'fields[appPreOrders]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
      ),
      'fields[preReleaseVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'builds' | 'platform' | 'version'").array(),
      ),
      'fields[appPrices]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'priceTier'").array(),
      ),
      'fields[inAppPurchases]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'").array(),
      ),
      'fields[betaAppReviewDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
      ),
      'fields[territories]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'currency'[]"),
      'fields[gameCenterEnabledVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'").array(),
      ),
      'fields[appStoreVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
      ),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'fields[betaAppLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
        ).array(),
      ),
      'fields[betaLicenseAgreements]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'agreementText' | 'app'").array(),
      ),
      'fields[endUserLicenseAgreements]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'agreementText' | 'app' | 'territories'").array(),
      ),
      'limit[appInfos]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[appStoreVersions]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[availableTerritories]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[betaAppLocalizations]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[betaGroups]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[builds]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[gameCenterEnabledVersions]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[inAppPurchases]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[preReleaseVersions]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[prices]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': AppsResponseSchema['~standard'] },
})

export const getV1AppsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appInfos' | 'appStoreVersions' | 'availableTerritories' | 'betaAppLocalizations' | 'betaAppReviewDetail' | 'betaGroups' | 'betaLicenseAgreement' | 'builds' | 'endUserLicenseAgreement' | 'gameCenterEnabledVersions' | 'inAppPurchases' | 'preOrder' | 'preReleaseVersions' | 'prices'",
        ).array(),
      ),
      'fields[betaGroups]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
      ),
      'fields[perfPowerMetrics]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'deviceType' | 'metricType' | 'platform'").array(),
      ),
      'fields[appInfos]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
        ).array(),
      ),
      'fields[appPreOrders]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
      ),
      'fields[preReleaseVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'builds' | 'platform' | 'version'").array(),
      ),
      'fields[appPrices]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'priceTier'").array(),
      ),
      'fields[inAppPurchases]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'").array(),
      ),
      'fields[betaAppReviewDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
      ),
      'fields[territories]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'currency'[]"),
      'fields[gameCenterEnabledVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'").array(),
      ),
      'fields[appStoreVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
      ),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'fields[betaAppLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
        ).array(),
      ),
      'fields[betaLicenseAgreements]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'agreementText' | 'app'").array(),
      ),
      'fields[endUserLicenseAgreements]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'agreementText' | 'app' | 'territories'").array(),
      ),
      'limit[appInfos]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[appStoreVersions]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[availableTerritories]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[betaAppLocalizations]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[betaGroups]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[builds]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[gameCenterEnabledVersions]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[inAppPurchases]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[preReleaseVersions]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[prices]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': AppResponseSchema['~standard'] },
})

export const patchV1AppsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppUpdateRequestSchema['~standard'] },
  response: { '~standard': AppResponseSchema['~standard'] },
})

export const getV1AppsIdAppInfosHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[ageRatingDeclarations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'alcoholTobaccoOrDrugUseOrReferences',
            'contests',
            'gambling',
            'gamblingAndContests',
            'gamblingSimulated',
            'horrorOrFearThemes',
            'kidsAgeBand',
            'matureOrSuggestiveThemes',
            'medicalOrTreatmentInformation',
            'profanityOrCrudeHumor',
            'seventeenPlus',
            'sexualContentGraphicAndNudity',
            'sexualContentOrNudity',
            'unrestrictedWebAccess',
            'violenceCartoonOrFantasy',
            'violenceRealistic',
            'violenceRealisticProlongedGraphicOrSadistic',
          ),
        ).array(),
      ),
      'fields[appInfos]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'ageRatingDeclaration' | 'app' | 'appInfoLocalizations' | 'appStoreAgeRating' | 'appStoreState' | 'brazilAgeRating' | 'kidsAgeBand' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
        ).array(),
      ),
      'fields[appCategories]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'parent' | 'platforms' | 'subcategories'").array(),
      ),
      'fields[appInfoLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appInfo' | 'locale' | 'name' | 'privacyPolicyText' | 'privacyPolicyUrl' | 'subtitle'",
        ).array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'appInfoLocalizations' | 'primaryCategory' | 'primarySubcategoryOne' | 'primarySubcategoryTwo' | 'secondaryCategory' | 'secondarySubcategoryOne' | 'secondarySubcategoryTwo'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppInfosResponseSchema['~standard'] },
})

export const getV1AppsIdAppStoreVersionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter[appStoreState]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'DEVELOPER_REMOVED_FROM_SALE',
            'DEVELOPER_REJECTED',
            'IN_REVIEW',
            'INVALID_BINARY',
            'METADATA_REJECTED',
            'PENDING_APPLE_RELEASE',
            'PENDING_CONTRACT',
            'PENDING_DEVELOPER_RELEASE',
            'PREPARE_FOR_SUBMISSION',
            'PREORDER_READY_FOR_SALE',
            'PROCESSING_FOR_APP_STORE',
            'READY_FOR_SALE',
            'REJECTED',
            'REMOVED_FROM_SALE',
            'WAITING_FOR_EXPORT_COMPLIANCE',
            'WAITING_FOR_REVIEW',
            'REPLACED_WITH_NEW_VERSION',
          ),
        ).array(),
      ),
      'filter[platform]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
      ),
      'filter[versionString]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[id]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fields[idfaDeclarations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreVersion' | 'attributesActionWithPreviousAd' | 'attributesAppInstallationToPreviousAd' | 'honorsLimitedAdTracking' | 'servesAds'",
        ).array(),
      ),
      'fields[appStoreVersionLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appPreviewSets' | 'appScreenshotSets' | 'appStoreVersion' | 'description' | 'keywords' | 'locale' | 'marketingUrl' | 'promotionalText' | 'supportUrl' | 'whatsNew'",
        ).array(),
      ),
      'fields[routingAppCoverages]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
      ),
      'fields[appStoreVersionPhasedReleases]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreVersion' | 'currentDayNumber' | 'phasedReleaseState' | 'startDate' | 'totalPauseDuration'",
        ).array(),
      ),
      'fields[ageRatingDeclarations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'alcoholTobaccoOrDrugUseOrReferences' | 'gamblingAndContests' | 'gamblingSimulated' | 'horrorOrFearThemes' | 'kidsAgeBand' | 'matureOrSuggestiveThemes' | 'medicalOrTreatmentInformation' | 'profanityOrCrudeHumor' | 'sexualContentGraphicAndNudity' | 'sexualContentOrNudity' | 'unrestrictedWebAccess' | 'violenceCartoonOrFantasy' | 'violenceRealistic' | 'violenceRealisticProlongedGraphicOrSadistic'",
        ).array(),
      ),
      'fields[appStoreReviewDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreReviewAttachments' | 'appStoreVersion' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
      ),
      'fields[appStoreVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
      ),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'fields[appStoreVersionSubmissions]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'appStoreVersion'[]"),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'ageRatingDeclaration' | 'app' | 'appStoreReviewDetail' | 'appStoreVersionLocalizations' | 'appStoreVersionPhasedRelease' | 'appStoreVersionSubmission' | 'build' | 'idfaDeclaration' | 'routingAppCoverage'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppStoreVersionsResponseSchema['~standard'] },
})

export const getV1AppsIdAvailableTerritoriesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[territories]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'currency'[]"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': TerritoriesResponseSchema['~standard'] },
})

export const getV1AppsIdBetaAppLocalizationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaAppLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BetaAppLocalizationsResponseSchema['~standard'] },
})

export const getV1AppsIdBetaAppReviewDetailHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaAppReviewDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BetaAppReviewDetailResponseSchema['~standard'] },
})

export const getV1AppsIdBetaGroupsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaGroups]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BetaGroupsResponseSchema['~standard'] },
})

export const getV1AppsIdBetaLicenseAgreementHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaLicenseAgreements]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'agreementText' | 'app'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BetaLicenseAgreementResponseSchema['~standard'] },
})

export const getV1AppsIdBuildsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BuildsResponseSchema['~standard'] },
})

export const getV1AppsIdEndUserLicenseAgreementHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[endUserLicenseAgreements]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'agreementText' | 'app' | 'territories'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': EndUserLicenseAgreementResponseSchema['~standard'] },
})

export const getV1AppsIdGameCenterEnabledVersionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter[platform]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
      ),
      'filter[versionString]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[id]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'versionString' | '-versionString'").array(),
      ),
      'fields[gameCenterEnabledVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'").array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'compatibleVersions'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': GameCenterEnabledVersionsResponseSchema['~standard'] },
})

export const getV1AppsIdInAppPurchasesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter[inAppPurchaseType]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION' | 'NON_CONSUMABLE' | 'CONSUMABLE' | 'NON_RENEWING_SUBSCRIPTION' | 'FREE_SUBSCRIPTION'",
        ).array(),
      ),
      'filter[canBeSubmitted]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'inAppPurchaseType' | '-inAppPurchaseType' | 'productId' | '-productId' | 'referenceName' | '-referenceName'",
        ).array(),
      ),
      'fields[inAppPurchases]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'").array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'apps'[]"),
    })['~standard'],
  },
  response: { '~standard': InAppPurchasesResponseSchema['~standard'] },
})

export const getV1AppsIdPerfPowerMetricsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter[deviceType]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[metricType]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'DISK' | 'HANG' | 'BATTERY' | 'LAUNCH' | 'MEMORY' | 'ANIMATION' | 'TERMINATION'",
        ).array(),
      ),
      'filter[platform]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'IOS'[]"),
    })['~standard'],
  },
  response: { '~standard': PerfPowerMetricsResponseSchema['~standard'] },
})

export const getV1AppsIdPreOrderHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appPreOrders]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'appReleaseDate' | 'preOrderAvailableDate'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppPreOrderResponseSchema['~standard'] },
})

export const getV1AppsIdPreReleaseVersionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[preReleaseVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'builds' | 'platform' | 'version'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': PreReleaseVersionsResponseSchema['~standard'] },
})

export const getV1AppsIdPricesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appPrices]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'priceTier'").array(),
      ),
      'fields[appPriceTiers]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'pricePoints'[]"),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'priceTier'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppPricesResponseSchema['~standard'] },
})

export const deleteV1AppsIdRelationshipsBetaTestersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AppBetaTestersLinkagesRequestSchema['~standard'] },
})

export const getV1BetaAppLocalizationsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[locale]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[app]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fields[betaAppLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'app'[]"),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BetaAppLocalizationsResponseSchema['~standard'] },
})

export const postV1BetaAppLocalizationsHandler = defineHandler({
  json: { '~standard': BetaAppLocalizationCreateRequestSchema['~standard'] },
  response: { '~standard': BetaAppLocalizationResponseSchema['~standard'] },
})

export const getV1BetaAppLocalizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaAppLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'description' | 'feedbackEmail' | 'locale' | 'marketingUrl' | 'privacyPolicyUrl' | 'tvOsPrivacyPolicy'",
        ).array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'app'[]"),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BetaAppLocalizationResponseSchema['~standard'] },
})

export const deleteV1BetaAppLocalizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1BetaAppLocalizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BetaAppLocalizationUpdateRequestSchema['~standard'] },
  response: { '~standard': BetaAppLocalizationResponseSchema['~standard'] },
})

export const getV1BetaAppLocalizationsIdAppHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppResponseSchema['~standard'] },
})

export const getV1BetaAppReviewDetailsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[app]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fields[betaAppReviewDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'app'[]"),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BetaAppReviewDetailsResponseSchema['~standard'] },
})

export const getV1BetaAppReviewDetailsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaAppReviewDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'contactEmail' | 'contactFirstName' | 'contactLastName' | 'contactPhone' | 'demoAccountName' | 'demoAccountPassword' | 'demoAccountRequired' | 'notes'",
        ).array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'app'[]"),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BetaAppReviewDetailResponseSchema['~standard'] },
})

export const patchV1BetaAppReviewDetailsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BetaAppReviewDetailUpdateRequestSchema['~standard'] },
  response: { '~standard': BetaAppReviewDetailResponseSchema['~standard'] },
})

export const getV1BetaAppReviewDetailsIdAppHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppResponseSchema['~standard'] },
})

export const getV1BetaAppReviewSubmissionsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[betaReviewState]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'WAITING_FOR_REVIEW' | 'IN_REVIEW' | 'REJECTED' | 'APPROVED'").array(),
      ),
      'filter[build]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'betaReviewState' | 'build'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'build'[]"),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BetaAppReviewSubmissionsResponseSchema['~standard'] },
})

export const postV1BetaAppReviewSubmissionsHandler = defineHandler({
  json: { '~standard': BetaAppReviewSubmissionCreateRequestSchema['~standard'] },
  response: { '~standard': BetaAppReviewSubmissionResponseSchema['~standard'] },
})

export const getV1BetaAppReviewSubmissionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'betaReviewState' | 'build'").array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'build'[]"),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BetaAppReviewSubmissionResponseSchema['~standard'] },
})

export const getV1BetaAppReviewSubmissionsIdBuildHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BuildResponseSchema['~standard'] },
})

export const getV1BetaBuildLocalizationsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[locale]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[build]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fields[betaBuildLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'build' | 'locale' | 'whatsNew'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'build'[]"),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BetaBuildLocalizationsResponseSchema['~standard'] },
})

export const postV1BetaBuildLocalizationsHandler = defineHandler({
  json: { '~standard': BetaBuildLocalizationCreateRequestSchema['~standard'] },
  response: { '~standard': BetaBuildLocalizationResponseSchema['~standard'] },
})

export const getV1BetaBuildLocalizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaBuildLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'build' | 'locale' | 'whatsNew'").array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'build'[]"),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BetaBuildLocalizationResponseSchema['~standard'] },
})

export const deleteV1BetaBuildLocalizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1BetaBuildLocalizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BetaBuildLocalizationUpdateRequestSchema['~standard'] },
  response: { '~standard': BetaBuildLocalizationResponseSchema['~standard'] },
})

export const getV1BetaBuildLocalizationsIdBuildHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BuildResponseSchema['~standard'] },
})

export const getV1BetaGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[isInternalGroup]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[name]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[publicLink]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[publicLinkEnabled]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[publicLinkLimitEnabled]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[app]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[builds]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[id]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'createdDate' | '-createdDate' | 'name' | '-name' | 'publicLinkEnabled' | '-publicLinkEnabled' | 'publicLinkLimit' | '-publicLinkLimit'",
        ).array(),
      ),
      'fields[betaGroups]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'betaTesters' | 'builds'").array(),
      ),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'fields[betaTesters]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit[betaTesters]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[builds]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 1000'),
    })['~standard'],
  },
  response: { '~standard': BetaGroupsResponseSchema['~standard'] },
})

export const postV1BetaGroupsHandler = defineHandler({
  json: { '~standard': BetaGroupCreateRequestSchema['~standard'] },
  response: { '~standard': BetaGroupResponseSchema['~standard'] },
})

export const getV1BetaGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaGroups]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'betaTesters' | 'builds'").array(),
      ),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'fields[betaTesters]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit[betaTesters]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[builds]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 1000'),
    })['~standard'],
  },
  response: { '~standard': BetaGroupResponseSchema['~standard'] },
})

export const deleteV1BetaGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1BetaGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BetaGroupUpdateRequestSchema['~standard'] },
  response: { '~standard': BetaGroupResponseSchema['~standard'] },
})

export const getV1BetaGroupsIdAppHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppResponseSchema['~standard'] },
})

export const getV1BetaGroupsIdBetaTestersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaTesters]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BetaTestersResponseSchema['~standard'] },
})

export const getV1BetaGroupsIdBuildsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BuildsResponseSchema['~standard'] },
})

export const getV1BetaGroupsIdRelationshipsBetaTestersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BetaGroupBetaTestersLinkagesResponseSchema['~standard'] },
})

export const postV1BetaGroupsIdRelationshipsBetaTestersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BetaGroupBetaTestersLinkagesRequestSchema['~standard'] },
})

export const deleteV1BetaGroupsIdRelationshipsBetaTestersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BetaGroupBetaTestersLinkagesRequestSchema['~standard'] },
})

export const getV1BetaGroupsIdRelationshipsBuildsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BetaGroupBuildsLinkagesResponseSchema['~standard'] },
})

export const postV1BetaGroupsIdRelationshipsBuildsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BetaGroupBuildsLinkagesRequestSchema['~standard'] },
})

export const deleteV1BetaGroupsIdRelationshipsBuildsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BetaGroupBuildsLinkagesRequestSchema['~standard'] },
})

export const getV1BetaLicenseAgreementsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[app]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fields[betaLicenseAgreements]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'agreementText' | 'app'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'app'[]"),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BetaLicenseAgreementsResponseSchema['~standard'] },
})

export const getV1BetaLicenseAgreementsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaLicenseAgreements]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'agreementText' | 'app'").array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'app'[]"),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BetaLicenseAgreementResponseSchema['~standard'] },
})

export const patchV1BetaLicenseAgreementsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BetaLicenseAgreementUpdateRequestSchema['~standard'] },
  response: { '~standard': BetaLicenseAgreementResponseSchema['~standard'] },
})

export const getV1BetaLicenseAgreementsIdAppHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppResponseSchema['~standard'] },
})

export const postV1BetaTesterInvitationsHandler = defineHandler({
  json: { '~standard': BetaTesterInvitationCreateRequestSchema['~standard'] },
  response: { '~standard': BetaTesterInvitationResponseSchema['~standard'] },
})

export const getV1BetaTestersHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[email]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[firstName]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[inviteType]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'EMAIL' | 'PUBLIC_LINK'").array(),
      ),
      'filter[lastName]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[apps]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[betaGroups]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[builds]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'email' | '-email' | 'firstName' | '-firstName' | 'inviteType' | '-inviteType' | 'lastName' | '-lastName'",
        ).array(),
      ),
      'fields[betaTesters]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'apps' | 'betaGroups' | 'builds'").array(),
      ),
      'fields[betaGroups]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
      ),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit[apps]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[betaGroups]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[builds]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': BetaTestersResponseSchema['~standard'] },
})

export const postV1BetaTestersHandler = defineHandler({
  json: { '~standard': BetaTesterCreateRequestSchema['~standard'] },
  response: { '~standard': BetaTesterResponseSchema['~standard'] },
})

export const getV1BetaTestersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaTesters]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'apps' | 'betaGroups' | 'builds'").array(),
      ),
      'fields[betaGroups]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
      ),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit[apps]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[betaGroups]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[builds]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': BetaTesterResponseSchema['~standard'] },
})

export const deleteV1BetaTestersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV1BetaTestersIdAppsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': AppsResponseSchema['~standard'] },
})

export const getV1BetaTestersIdBetaGroupsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaGroups]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'betaTesters' | 'builds' | 'createdDate' | 'feedbackEnabled' | 'isInternalGroup' | 'name' | 'publicLink' | 'publicLinkEnabled' | 'publicLinkId' | 'publicLinkLimit' | 'publicLinkLimitEnabled'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BetaGroupsResponseSchema['~standard'] },
})

export const getV1BetaTestersIdBuildsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BuildsResponseSchema['~standard'] },
})

export const getV1BetaTestersIdRelationshipsAppsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BetaTesterAppsLinkagesResponseSchema['~standard'] },
})

export const deleteV1BetaTestersIdRelationshipsAppsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BetaTesterAppsLinkagesRequestSchema['~standard'] },
})

export const getV1BetaTestersIdRelationshipsBetaGroupsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BetaTesterBetaGroupsLinkagesResponseSchema['~standard'] },
})

export const postV1BetaTestersIdRelationshipsBetaGroupsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BetaTesterBetaGroupsLinkagesRequestSchema['~standard'] },
})

export const deleteV1BetaTestersIdRelationshipsBetaGroupsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BetaTesterBetaGroupsLinkagesRequestSchema['~standard'] },
})

export const getV1BetaTestersIdRelationshipsBuildsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BetaTesterBuildsLinkagesResponseSchema['~standard'] },
})

export const postV1BetaTestersIdRelationshipsBuildsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BetaTesterBuildsLinkagesRequestSchema['~standard'] },
})

export const deleteV1BetaTestersIdRelationshipsBuildsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BetaTesterBuildsLinkagesRequestSchema['~standard'] },
})

export const getV1BuildBetaDetailsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[build]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[id]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fields[buildBetaDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'build'[]"),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BuildBetaDetailsResponseSchema['~standard'] },
})

export const getV1BuildBetaDetailsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[buildBetaDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'").array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'build'[]"),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BuildBetaDetailResponseSchema['~standard'] },
})

export const patchV1BuildBetaDetailsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BuildBetaDetailUpdateRequestSchema['~standard'] },
  response: { '~standard': BuildBetaDetailResponseSchema['~standard'] },
})

export const getV1BuildBetaDetailsIdBuildHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BuildResponseSchema['~standard'] },
})

export const postV1BuildBetaNotificationsHandler = defineHandler({
  json: { '~standard': BuildBetaNotificationCreateRequestSchema['~standard'] },
  response: { '~standard': BuildBetaNotificationResponseSchema['~standard'] },
})

export const getV1BuildsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[betaAppReviewSubmission.betaReviewState]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'WAITING_FOR_REVIEW' | 'IN_REVIEW' | 'REJECTED' | 'APPROVED'").array(),
      ),
      'filter[expired]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[preReleaseVersion.platform]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
      ),
      'filter[preReleaseVersion.version]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[processingState]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'PROCESSING' | 'FAILED' | 'INVALID' | 'VALID'").array(),
      ),
      'filter[usesNonExemptEncryption]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[version]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[app]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[appStoreVersion]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[betaGroups]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[preReleaseVersion]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[id]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'preReleaseVersion' | '-preReleaseVersion' | 'uploadedDate' | '-uploadedDate' | 'version' | '-version'",
        ).array(),
      ),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'appEncryptionDeclaration' | 'appStoreVersion' | 'betaAppReviewSubmission' | 'betaBuildLocalizations' | 'buildBetaDetail' | 'icons' | 'individualTesters' | 'preReleaseVersion'",
        ).array(),
      ),
      'fields[appEncryptionDeclarations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
        ).array(),
      ),
      'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'betaReviewState' | 'build'").array(),
      ),
      'fields[buildBetaDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'").array(),
      ),
      'fields[buildIcons]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'iconAsset' | 'iconType'").array(),
      ),
      'fields[perfPowerMetrics]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'deviceType' | 'metricType' | 'platform'").array(),
      ),
      'fields[preReleaseVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'builds' | 'platform' | 'version'").array(),
      ),
      'fields[appStoreVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
      ),
      'fields[diagnosticSignatures]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'diagnosticType' | 'logs' | 'signature' | 'weight'").array(),
      ),
      'fields[betaTesters]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
      ),
      'fields[betaBuildLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'build' | 'locale' | 'whatsNew'").array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit[betaBuildLocalizations]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[icons]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[individualTesters]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': BuildsResponseSchema['~standard'] },
})

export const getV1BuildsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'appEncryptionDeclaration' | 'appStoreVersion' | 'betaAppReviewSubmission' | 'betaBuildLocalizations' | 'buildBetaDetail' | 'icons' | 'individualTesters' | 'preReleaseVersion'",
        ).array(),
      ),
      'fields[appEncryptionDeclarations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
        ).array(),
      ),
      'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'betaReviewState' | 'build'").array(),
      ),
      'fields[buildBetaDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'").array(),
      ),
      'fields[buildIcons]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'iconAsset' | 'iconType'").array(),
      ),
      'fields[perfPowerMetrics]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'deviceType' | 'metricType' | 'platform'").array(),
      ),
      'fields[preReleaseVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'builds' | 'platform' | 'version'").array(),
      ),
      'fields[appStoreVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
      ),
      'fields[diagnosticSignatures]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'diagnosticType' | 'logs' | 'signature' | 'weight'").array(),
      ),
      'fields[betaTesters]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
      ),
      'fields[betaBuildLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'build' | 'locale' | 'whatsNew'").array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit[betaBuildLocalizations]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[icons]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[individualTesters]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': BuildResponseSchema['~standard'] },
})

export const patchV1BuildsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BuildUpdateRequestSchema['~standard'] },
  response: { '~standard': BuildResponseSchema['~standard'] },
})

export const getV1BuildsIdAppHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppResponseSchema['~standard'] },
})

export const getV1BuildsIdAppEncryptionDeclarationHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appEncryptionDeclarations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'appEncryptionDeclarationState' | 'availableOnFrenchStore' | 'builds' | 'codeValue' | 'containsProprietaryCryptography' | 'containsThirdPartyCryptography' | 'documentName' | 'documentType' | 'documentUrl' | 'exempt' | 'platform' | 'uploadedDate' | 'usesEncryption'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppEncryptionDeclarationResponseSchema['~standard'] },
})

export const getV1BuildsIdAppStoreVersionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[appStoreVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreState',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'copyright',
            'createdDate',
            'downloadable',
            'earliestReleaseDate',
            'idfaDeclaration',
            'platform',
            'releaseType',
            'routingAppCoverage',
            'usesIdfa',
            'versionString',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppStoreVersionResponseSchema['~standard'] },
})

export const getV1BuildsIdBetaAppReviewSubmissionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaAppReviewSubmissions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'betaReviewState' | 'build'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BetaAppReviewSubmissionResponseSchema['~standard'] },
})

export const getV1BuildsIdBetaBuildLocalizationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaBuildLocalizations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'build' | 'locale' | 'whatsNew'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BetaBuildLocalizationsResponseSchema['~standard'] },
})

export const getV1BuildsIdBuildBetaDetailHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[buildBetaDetails]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'autoNotifyEnabled' | 'build' | 'externalBuildState' | 'internalBuildState'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BuildBetaDetailResponseSchema['~standard'] },
})

export const getV1BuildsIdDiagnosticSignaturesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter[diagnosticType]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'DISK_WRITES'[]"),
      'fields[diagnosticSignatures]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'diagnosticType' | 'logs' | 'signature' | 'weight'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': DiagnosticSignaturesResponseSchema['~standard'] },
})

export const getV1BuildsIdIconsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[buildIcons]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'iconAsset' | 'iconType'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BuildIconsResponseSchema['~standard'] },
})

export const getV1BuildsIdIndividualTestersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[betaTesters]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'apps' | 'betaGroups' | 'builds' | 'email' | 'firstName' | 'inviteType' | 'lastName'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BetaTestersResponseSchema['~standard'] },
})

export const getV1BuildsIdPerfPowerMetricsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter[deviceType]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[metricType]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'DISK' | 'HANG' | 'BATTERY' | 'LAUNCH' | 'MEMORY' | 'ANIMATION' | 'TERMINATION'",
        ).array(),
      ),
      'filter[platform]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'IOS'[]"),
    })['~standard'],
  },
  response: { '~standard': PerfPowerMetricsResponseSchema['~standard'] },
})

export const getV1BuildsIdPreReleaseVersionHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[preReleaseVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'builds' | 'platform' | 'version'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': PrereleaseVersionResponseSchema['~standard'] },
})

export const getV1BuildsIdRelationshipsAppEncryptionDeclarationHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': BuildAppEncryptionDeclarationLinkageResponseSchema['~standard'] },
})

export const patchV1BuildsIdRelationshipsAppEncryptionDeclarationHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BuildAppEncryptionDeclarationLinkageRequestSchema['~standard'] },
})

export const postV1BuildsIdRelationshipsBetaGroupsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BuildBetaGroupsLinkagesRequestSchema['~standard'] },
})

export const deleteV1BuildsIdRelationshipsBetaGroupsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BuildBetaGroupsLinkagesRequestSchema['~standard'] },
})

export const getV1BuildsIdRelationshipsIndividualTestersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BuildIndividualTestersLinkagesResponseSchema['~standard'] },
})

export const postV1BuildsIdRelationshipsIndividualTestersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BuildIndividualTestersLinkagesRequestSchema['~standard'] },
})

export const deleteV1BuildsIdRelationshipsIndividualTestersHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BuildIndividualTestersLinkagesRequestSchema['~standard'] },
})

export const postV1BundleIdCapabilitiesHandler = defineHandler({
  json: { '~standard': BundleIdCapabilityCreateRequestSchema['~standard'] },
  response: { '~standard': BundleIdCapabilityResponseSchema['~standard'] },
})

export const deleteV1BundleIdCapabilitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1BundleIdCapabilitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BundleIdCapabilityUpdateRequestSchema['~standard'] },
  response: { '~standard': BundleIdCapabilityResponseSchema['~standard'] },
})

export const getV1BundleIdsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[identifier]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[name]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[platform]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'IOS' | 'MAC_OS'").array(),
      ),
      'filter[seedId]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[id]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'id' | '-id' | 'identifier' | '-identifier' | 'name' | '-name' | 'platform' | '-platform' | 'seedId' | '-seedId'",
        ).array(),
      ),
      'fields[bundleIds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'bundleIdCapabilities' | 'profiles'").array(),
      ),
      'fields[bundleIdCapabilities]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'bundleId' | 'capabilityType' | 'settings'").array(),
      ),
      'fields[profiles]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
        ).array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit[bundleIdCapabilities]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[profiles]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': BundleIdsResponseSchema['~standard'] },
})

export const postV1BundleIdsHandler = defineHandler({
  json: { '~standard': BundleIdCreateRequestSchema['~standard'] },
  response: { '~standard': BundleIdResponseSchema['~standard'] },
})

export const getV1BundleIdsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[bundleIds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
        ).array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'bundleIdCapabilities' | 'profiles'").array(),
      ),
      'fields[bundleIdCapabilities]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'bundleId' | 'capabilityType' | 'settings'").array(),
      ),
      'fields[profiles]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
        ).array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit[bundleIdCapabilities]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[profiles]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': BundleIdResponseSchema['~standard'] },
})

export const deleteV1BundleIdsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1BundleIdsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': BundleIdUpdateRequestSchema['~standard'] },
  response: { '~standard': BundleIdResponseSchema['~standard'] },
})

export const getV1BundleIdsIdAppHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppResponseSchema['~standard'] },
})

export const getV1BundleIdsIdBundleIdCapabilitiesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[bundleIdCapabilities]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'bundleId' | 'capabilityType' | 'settings'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BundleIdCapabilitiesResponseSchema['~standard'] },
})

export const getV1BundleIdsIdProfilesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[profiles]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': ProfilesResponseSchema['~standard'] },
})

export const getV1CertificatesHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[certificateType]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'IOS_DEVELOPMENT' | 'IOS_DISTRIBUTION' | 'MAC_APP_DISTRIBUTION' | 'MAC_INSTALLER_DISTRIBUTION' | 'MAC_APP_DEVELOPMENT' | 'DEVELOPER_ID_KEXT' | 'DEVELOPER_ID_APPLICATION' | 'DEVELOPMENT' | 'DISTRIBUTION'",
        ).array(),
      ),
      'filter[displayName]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[serialNumber]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[id]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'certificateType' | '-certificateType' | 'displayName' | '-displayName' | 'id' | '-id' | 'serialNumber' | '-serialNumber'",
        ).array(),
      ),
      'fields[certificates]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': CertificatesResponseSchema['~standard'] },
})

export const postV1CertificatesHandler = defineHandler({
  json: { '~standard': CertificateCreateRequestSchema['~standard'] },
  response: { '~standard': CertificateResponseSchema['~standard'] },
})

export const getV1CertificatesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[certificates]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': CertificateResponseSchema['~standard'] },
})

export const deleteV1CertificatesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV1DevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[name]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[platform]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'IOS' | 'MAC_OS'").array(),
      ),
      'filter[status]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ENABLED' | 'DISABLED'").array(),
      ),
      'filter[udid]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[id]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'id' | '-id' | 'name' | '-name' | 'platform' | '-platform' | 'status' | '-status' | 'udid' | '-udid'",
        ).array(),
      ),
      'fields[devices]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': DevicesResponseSchema['~standard'] },
})

export const postV1DevicesHandler = defineHandler({
  json: { '~standard': DeviceCreateRequestSchema['~standard'] },
  response: { '~standard': DeviceResponseSchema['~standard'] },
})

export const getV1DevicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[devices]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': DeviceResponseSchema['~standard'] },
})

export const patchV1DevicesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': DeviceUpdateRequestSchema['~standard'] },
  response: { '~standard': DeviceResponseSchema['~standard'] },
})

export const getV1DiagnosticSignaturesIdLogsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': DiagnosticLogsResponseSchema['~standard'] },
})

export const postV1EndUserLicenseAgreementsHandler = defineHandler({
  json: { '~standard': EndUserLicenseAgreementCreateRequestSchema['~standard'] },
  response: { '~standard': EndUserLicenseAgreementResponseSchema['~standard'] },
})

export const getV1EndUserLicenseAgreementsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[endUserLicenseAgreements]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'agreementText' | 'app' | 'territories'").array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'territories'").array(),
      ),
      'fields[territories]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'currency'[]"),
      'limit[territories]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': EndUserLicenseAgreementResponseSchema['~standard'] },
})

export const deleteV1EndUserLicenseAgreementsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1EndUserLicenseAgreementsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': EndUserLicenseAgreementUpdateRequestSchema['~standard'] },
  response: { '~standard': EndUserLicenseAgreementResponseSchema['~standard'] },
})

export const getV1EndUserLicenseAgreementsIdTerritoriesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[territories]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'currency'[]"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': TerritoriesResponseSchema['~standard'] },
})

export const getV1FinanceReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[regionCode]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[reportDate]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[reportType]': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'FINANCIAL' | 'FINANCE_DETAIL'").array(),
      ),
      'filter[vendorNumber]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getV1GameCenterEnabledVersionsIdCompatibleVersionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter[platform]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
      ),
      'filter[versionString]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[app]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[id]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'versionString' | '-versionString'").array(),
      ),
      'fields[gameCenterEnabledVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'compatibleVersions' | 'iconAsset' | 'platform' | 'versionString'").array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'compatibleVersions'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': GameCenterEnabledVersionsResponseSchema['~standard'] },
})

export const getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler = defineHandler(
  {
    param: { '~standard': type({ id: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
      })['~standard'],
    },
    response: {
      '~standard': GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema['~standard'],
    },
  },
)

export const postV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler =
  defineHandler({
    param: { '~standard': type({ id: 'string' })['~standard'] },
    json: {
      '~standard': GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema['~standard'],
    },
  })

export const deleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler =
  defineHandler({
    param: { '~standard': type({ id: 'string' })['~standard'] },
    json: {
      '~standard': GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema['~standard'],
    },
  })

export const patchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler =
  defineHandler({
    param: { '~standard': type({ id: 'string' })['~standard'] },
    json: {
      '~standard': GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema['~standard'],
    },
  })

export const postV1IdfaDeclarationsHandler = defineHandler({
  json: { '~standard': IdfaDeclarationCreateRequestSchema['~standard'] },
  response: { '~standard': IdfaDeclarationResponseSchema['~standard'] },
})

export const deleteV1IdfaDeclarationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1IdfaDeclarationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': IdfaDeclarationUpdateRequestSchema['~standard'] },
  response: { '~standard': IdfaDeclarationResponseSchema['~standard'] },
})

export const getV1InAppPurchasesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[inAppPurchases]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'apps' | 'inAppPurchaseType' | 'productId' | 'referenceName' | 'state'").array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'apps'[]"),
      'limit[apps]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': InAppPurchaseResponseSchema['~standard'] },
})

export const getV1PreReleaseVersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[builds.expired]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[builds.processingState]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'PROCESSING' | 'FAILED' | 'INVALID' | 'VALID'").array(),
      ),
      'filter[platform]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'IOS' | 'MAC_OS' | 'TV_OS'").array(),
      ),
      'filter[version]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[app]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[builds]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'version' | '-version'").array(),
      ),
      'fields[preReleaseVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'builds' | 'platform' | 'version'").array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'builds'").array(),
      ),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit[builds]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': PreReleaseVersionsResponseSchema['~standard'] },
})

export const getV1PreReleaseVersionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[preReleaseVersions]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'builds' | 'platform' | 'version'").array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'app' | 'builds'").array(),
      ),
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit[builds]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': PrereleaseVersionResponseSchema['~standard'] },
})

export const getV1PreReleaseVersionsIdAppHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': AppResponseSchema['~standard'] },
})

export const getV1PreReleaseVersionsIdBuildsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[builds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'betaGroups',
            'buildBetaDetail',
            'diagnosticSignatures',
            'expirationDate',
            'expired',
            'iconAssetToken',
            'icons',
            'individualTesters',
            'minOsVersion',
            'perfPowerMetrics',
            'preReleaseVersion',
            'processingState',
            'uploadedDate',
            'usesNonExemptEncryption',
            'version',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': BuildsResponseSchema['~standard'] },
})

export const getV1ProfilesHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[name]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[profileState]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ACTIVE' | 'INVALID'").array(),
      ),
      'filter[profileType]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'IOS_APP_DEVELOPMENT' | 'IOS_APP_STORE' | 'IOS_APP_ADHOC' | 'IOS_APP_INHOUSE' | 'MAC_APP_DEVELOPMENT' | 'MAC_APP_STORE' | 'MAC_APP_DIRECT' | 'TVOS_APP_DEVELOPMENT' | 'TVOS_APP_STORE' | 'TVOS_APP_ADHOC' | 'TVOS_APP_INHOUSE' | 'MAC_CATALYST_APP_DEVELOPMENT' | 'MAC_CATALYST_APP_STORE' | 'MAC_CATALYST_APP_DIRECT'",
        ).array(),
      ),
      'filter[id]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'id' | '-id' | 'name' | '-name' | 'profileState' | '-profileState' | 'profileType' | '-profileType'",
        ).array(),
      ),
      'fields[profiles]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'bundleId' | 'certificates' | 'devices'").array(),
      ),
      'fields[certificates]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
        ).array(),
      ),
      'fields[devices]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
        ).array(),
      ),
      'fields[bundleIds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
        ).array(),
      ),
      'limit[certificates]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[devices]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': ProfilesResponseSchema['~standard'] },
})

export const postV1ProfilesHandler = defineHandler({
  json: { '~standard': ProfileCreateRequestSchema['~standard'] },
  response: { '~standard': ProfileResponseSchema['~standard'] },
})

export const getV1ProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[profiles]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'bundleId' | 'certificates' | 'createdDate' | 'devices' | 'expirationDate' | 'name' | 'platform' | 'profileContent' | 'profileState' | 'profileType' | 'uuid'",
        ).array(),
      ),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'bundleId' | 'certificates' | 'devices'").array(),
      ),
      'fields[certificates]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
        ).array(),
      ),
      'fields[devices]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
        ).array(),
      ),
      'fields[bundleIds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
        ).array(),
      ),
      'limit[certificates]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'limit[devices]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': ProfileResponseSchema['~standard'] },
})

export const deleteV1ProfilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV1ProfilesIdBundleIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[bundleIds]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'app' | 'bundleIdCapabilities' | 'identifier' | 'name' | 'platform' | 'profiles' | 'seedId'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': BundleIdResponseSchema['~standard'] },
})

export const getV1ProfilesIdCertificatesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[certificates]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'certificateContent' | 'certificateType' | 'csrContent' | 'displayName' | 'expirationDate' | 'name' | 'platform' | 'serialNumber'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': CertificatesResponseSchema['~standard'] },
})

export const getV1ProfilesIdDevicesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[devices]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'addedDate' | 'deviceClass' | 'model' | 'name' | 'platform' | 'status' | 'udid'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': DevicesResponseSchema['~standard'] },
})

export const postV1RoutingAppCoveragesHandler = defineHandler({
  json: { '~standard': RoutingAppCoverageCreateRequestSchema['~standard'] },
  response: { '~standard': RoutingAppCoverageResponseSchema['~standard'] },
})

export const getV1RoutingAppCoveragesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[routingAppCoverages]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'appStoreVersion' | 'assetDeliveryState' | 'fileName' | 'fileSize' | 'sourceFileChecksum' | 'uploadOperations' | 'uploaded'",
        ).array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'appStoreVersion'[]"),
    })['~standard'],
  },
  response: { '~standard': RoutingAppCoverageResponseSchema['~standard'] },
})

export const deleteV1RoutingAppCoveragesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1RoutingAppCoveragesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': RoutingAppCoverageUpdateRequestSchema['~standard'] },
  response: { '~standard': RoutingAppCoverageResponseSchema['~standard'] },
})

export const getV1SalesReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[frequency]': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY'").array(),
      ),
      'filter[reportDate]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[reportSubType]': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'SUMMARY' | 'DETAILED' | 'OPT_IN'").array(),
      ),
      'filter[reportType]': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'SALES' | 'PRE_ORDER' | 'NEWSSTAND' | 'SUBSCRIPTION' | 'SUBSCRIPTION_EVENT' | 'SUBSCRIBER'",
        ).array(),
      ),
      'filter[vendorNumber]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[version]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getV1TerritoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'fields[territories]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'currency'[]"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': TerritoriesResponseSchema['~standard'] },
})

export const getV1UserInvitationsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[email]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[roles]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'ADMIN' | 'FINANCE' | 'TECHNICAL' | 'ACCOUNT_HOLDER' | 'READ_ONLY' | 'SALES' | 'MARKETING' | 'APP_MANAGER' | 'DEVELOPER' | 'ACCESS_TO_REPORTS' | 'CUSTOMER_SUPPORT' | 'CREATE_APPS' | 'CLOUD_MANAGED_DEVELOPER_ID' | 'CLOUD_MANAGED_APP_DISTRIBUTION'",
        ).array(),
      ),
      'filter[visibleApps]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'email' | '-email' | 'lastName' | '-lastName'").array(),
      ),
      'fields[userInvitations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'allAppsVisible' | 'email' | 'expirationDate' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'visibleApps'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'visibleApps'[]"),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit[visibleApps]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': UserInvitationsResponseSchema['~standard'] },
})

export const postV1UserInvitationsHandler = defineHandler({
  json: { '~standard': UserInvitationCreateRequestSchema['~standard'] },
  response: { '~standard': UserInvitationResponseSchema['~standard'] },
})

export const getV1UserInvitationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[userInvitations]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'allAppsVisible' | 'email' | 'expirationDate' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'visibleApps'",
        ).array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'visibleApps'[]"),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit[visibleApps]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': UserInvitationResponseSchema['~standard'] },
})

export const deleteV1UserInvitationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV1UserInvitationsIdVisibleAppsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': AppsResponseSchema['~standard'] },
})

export const getV1UsersHandler = defineHandler({
  query: {
    '~standard': type({
      'filter[roles]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'ADMIN' | 'FINANCE' | 'TECHNICAL' | 'ACCOUNT_HOLDER' | 'READ_ONLY' | 'SALES' | 'MARKETING' | 'APP_MANAGER' | 'DEVELOPER' | 'ACCESS_TO_REPORTS' | 'CUSTOMER_SUPPORT' | 'CREATE_APPS' | 'CLOUD_MANAGED_DEVELOPER_ID' | 'CLOUD_MANAGED_APP_DISTRIBUTION'",
        ).array(),
      ),
      'filter[username]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[visibleApps]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'lastName' | '-lastName' | 'username' | '-username'").array(),
      ),
      'fields[users]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'allAppsVisible' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'username' | 'visibleApps'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'visibleApps'[]"),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit[visibleApps]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': UsersResponseSchema['~standard'] },
})

export const getV1UsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[users]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'allAppsVisible' | 'firstName' | 'lastName' | 'provisioningAllowed' | 'roles' | 'username' | 'visibleApps'",
        ).array(),
      ),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'visibleApps'[]"),
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit[visibleApps]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': UserResponseSchema['~standard'] },
})

export const deleteV1UsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchV1UsersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UserUpdateRequestSchema['~standard'] },
  response: { '~standard': UserResponseSchema['~standard'] },
})

export const getV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': UserVisibleAppsLinkagesResponseSchema['~standard'] },
})

export const postV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UserVisibleAppsLinkagesRequestSchema['~standard'] },
})

export const deleteV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UserVisibleAppsLinkagesRequestSchema['~standard'] },
})

export const patchV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UserVisibleAppsLinkagesRequestSchema['~standard'] },
})

export const getV1UsersIdVisibleAppsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields[apps]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
            'appInfos',
            'appStoreVersions',
            'availableInNewTerritories',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'betaTesters',
            'builds',
            'bundleId',
            'contentRightsDeclaration',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'isOrEverWasMadeForKids',
            'name',
            'perfPowerMetrics',
            'preOrder',
            'preReleaseVersions',
            'prices',
            'primaryLocale',
            'sku',
          ),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': AppsResponseSchema['~standard'] },
})
