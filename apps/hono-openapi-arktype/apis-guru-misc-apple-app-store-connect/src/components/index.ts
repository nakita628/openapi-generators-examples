import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const KidsAgeBandSchema = type(
  "'FIVE_AND_UNDER' | 'SIX_TO_EIGHT' | 'NINE_TO_ELEVEN'",
).configure({ ref: 'KidsAgeBand' })

export type KidsAgeBand = typeof KidsAgeBandSchema.infer

export const ResourceLinksSchema = type({ self: 'string' }).configure({ ref: 'ResourceLinks' })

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
}).configure({ ref: 'AgeRatingDeclaration' })

export type AgeRatingDeclaration = typeof AgeRatingDeclarationSchema.infer

export const DocumentLinksSchema = type({ self: 'string' }).configure({ ref: 'DocumentLinks' })

export type DocumentLinks = typeof DocumentLinksSchema.infer

export const AgeRatingDeclarationResponseSchema = type({
  data: AgeRatingDeclarationSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'AgeRatingDeclarationResponse' })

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
}).configure({ ref: 'AgeRatingDeclarationUpdateRequest' })

export type AgeRatingDeclarationUpdateRequest = typeof AgeRatingDeclarationUpdateRequestSchema.infer

export const PagingInformationSchema = type({
  paging: type({ limit: 'number.integer', total: 'number.integer' }),
}).configure({ ref: 'PagingInformation' })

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
}).configure({ ref: 'App' })

export type App = typeof AppSchema.infer

export const AppBetaTestersLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
}).configure({ ref: 'AppBetaTestersLinkagesRequest' })

export type AppBetaTestersLinkagesRequest = typeof AppBetaTestersLinkagesRequestSchema.infer

export const PlatformSchema = type("'IOS' | 'MAC_OS' | 'TV_OS'").configure({ ref: 'Platform' })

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
}).configure({ ref: 'AppCategory' })

export type AppCategory = typeof AppCategorySchema.infer

export const PagedDocumentLinksSchema = type({
  'first?': 'string',
  'next?': 'string',
  self: 'string',
}).configure({ ref: 'PagedDocumentLinks' })

export type PagedDocumentLinks = typeof PagedDocumentLinksSchema.infer

export const AppCategoriesResponseSchema = type({
  data: type(AppCategorySchema).array(),
  'included?': type(type(AppCategorySchema).or(AppCategorySchema)).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'AppCategoriesResponse' })

export type AppCategoriesResponse = typeof AppCategoriesResponseSchema.infer

export const AppCategoryResponseSchema = type({
  data: AppCategorySchema,
  'included?': type(type(AppCategorySchema).or(AppCategorySchema)).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'AppCategoryResponse' })

export type AppCategoryResponse = typeof AppCategoryResponseSchema.infer

export const AppEncryptionDeclarationStateSchema = type(
  "'IN_REVIEW' | 'APPROVED' | 'REJECTED' | 'INVALID' | 'EXPIRED'",
).configure({ ref: 'AppEncryptionDeclarationState' })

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
}).configure({ ref: 'AppEncryptionDeclaration' })

export type AppEncryptionDeclaration = typeof AppEncryptionDeclarationSchema.infer

export const AppEncryptionDeclarationBuildsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'builds'" })).array(),
}).configure({ ref: 'AppEncryptionDeclarationBuildsLinkagesRequest' })

export type AppEncryptionDeclarationBuildsLinkagesRequest =
  typeof AppEncryptionDeclarationBuildsLinkagesRequestSchema.infer

export const AppEncryptionDeclarationResponseSchema = type({
  data: AppEncryptionDeclarationSchema,
  'included?': type(AppSchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'AppEncryptionDeclarationResponse' })

export type AppEncryptionDeclarationResponse = typeof AppEncryptionDeclarationResponseSchema.infer

export const AppEncryptionDeclarationsResponseSchema = type({
  data: type(AppEncryptionDeclarationSchema).array(),
  'included?': type(AppSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'AppEncryptionDeclarationsResponse' })

export type AppEncryptionDeclarationsResponse = typeof AppEncryptionDeclarationsResponseSchema.infer

export const AppStoreAgeRatingSchema = type(
  "'FOUR_PLUS' | 'NINE_PLUS' | 'TWELVE_PLUS' | 'SEVENTEEN_PLUS'",
).configure({ ref: 'AppStoreAgeRating' })

export type AppStoreAgeRating = typeof AppStoreAgeRatingSchema.infer

export const AppStoreVersionStateSchema = type
  .enumerated(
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
  .configure({ ref: 'AppStoreVersionState' })

export type AppStoreVersionState = typeof AppStoreVersionStateSchema.infer

export const BrazilAgeRatingSchema = type(
  "'L' | 'TEN' | 'TWELVE' | 'FOURTEEN' | 'SIXTEEN' | 'EIGHTEEN'",
).configure({ ref: 'BrazilAgeRating' })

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
}).configure({ ref: 'AppInfo' })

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
}).configure({ ref: 'AppInfoLocalization' })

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
}).configure({ ref: 'AppInfoLocalizationCreateRequest' })

export type AppInfoLocalizationCreateRequest = typeof AppInfoLocalizationCreateRequestSchema.infer

export const AppInfoLocalizationResponseSchema = type({
  data: AppInfoLocalizationSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'AppInfoLocalizationResponse' })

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
}).configure({ ref: 'AppInfoLocalizationUpdateRequest' })

export type AppInfoLocalizationUpdateRequest = typeof AppInfoLocalizationUpdateRequestSchema.infer

export const AppInfoLocalizationsResponseSchema = type({
  data: type(AppInfoLocalizationSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'AppInfoLocalizationsResponse' })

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
}).configure({ ref: 'AppInfoResponse' })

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
}).configure({ ref: 'AppInfoUpdateRequest' })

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
}).configure({ ref: 'AppInfosResponse' })

export type AppInfosResponse = typeof AppInfosResponseSchema.infer

export const AppMediaStateErrorSchema = type({
  'code?': 'string',
  'description?': 'string',
}).configure({ ref: 'AppMediaStateError' })

export type AppMediaStateError = typeof AppMediaStateErrorSchema.infer

export const AppMediaAssetStateSchema = type({
  'errors?': type(AppMediaStateErrorSchema).array(),
  'state?': "'AWAITING_UPLOAD' | 'UPLOAD_COMPLETE' | 'COMPLETE' | 'FAILED'",
  'warnings?': type(AppMediaStateErrorSchema).array(),
}).configure({ ref: 'AppMediaAssetState' })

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
}).configure({ ref: 'AppPreOrder' })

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
}).configure({ ref: 'AppPreOrderCreateRequest' })

export type AppPreOrderCreateRequest = typeof AppPreOrderCreateRequestSchema.infer

export const AppPreOrderResponseSchema = type({
  data: AppPreOrderSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'AppPreOrderResponse' })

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
}).configure({ ref: 'AppPreOrderUpdateRequest' })

export type AppPreOrderUpdateRequest = typeof AppPreOrderUpdateRequestSchema.infer

export const ImageAssetSchema = type({
  'height?': 'number.integer',
  'templateUrl?': 'string',
  'width?': 'number.integer',
}).configure({ ref: 'ImageAsset' })

export type ImageAsset = typeof ImageAssetSchema.infer

export const UploadOperationHeaderSchema = type({
  'name?': 'string',
  'value?': 'string',
}).configure({ ref: 'UploadOperationHeader' })

export type UploadOperationHeader = typeof UploadOperationHeaderSchema.infer

export const UploadOperationSchema = type({
  'length?': 'number.integer',
  'method?': 'string',
  'offset?': 'number.integer',
  'requestHeaders?': type(UploadOperationHeaderSchema).array(),
  'url?': 'string',
}).configure({ ref: 'UploadOperation' })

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
}).configure({ ref: 'AppPreview' })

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
}).configure({ ref: 'AppPreviewCreateRequest' })

export type AppPreviewCreateRequest = typeof AppPreviewCreateRequestSchema.infer

export const AppPreviewResponseSchema = type({
  data: AppPreviewSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'AppPreviewResponse' })

export type AppPreviewResponse = typeof AppPreviewResponseSchema.infer

export const PreviewTypeSchema = type(
  "'IPHONE_65' | 'IPHONE_58' | 'IPHONE_55' | 'IPHONE_47' | 'IPHONE_40' | 'IPHONE_35' | 'IPAD_PRO_3GEN_129' | 'IPAD_PRO_3GEN_11' | 'IPAD_PRO_129' | 'IPAD_105' | 'IPAD_97' | 'DESKTOP' | 'WATCH_SERIES_4' | 'WATCH_SERIES_3' | 'APPLE_TV'",
).configure({ ref: 'PreviewType' })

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
}).configure({ ref: 'AppPreviewSet' })

export type AppPreviewSet = typeof AppPreviewSetSchema.infer

export const AppPreviewSetAppPreviewsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'appPreviews'" })).array(),
}).configure({ ref: 'AppPreviewSetAppPreviewsLinkagesRequest' })

export type AppPreviewSetAppPreviewsLinkagesRequest =
  typeof AppPreviewSetAppPreviewsLinkagesRequestSchema.infer

export const AppPreviewSetAppPreviewsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'appPreviews'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'AppPreviewSetAppPreviewsLinkagesResponse' })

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
}).configure({ ref: 'AppPreviewSetCreateRequest' })

export type AppPreviewSetCreateRequest = typeof AppPreviewSetCreateRequestSchema.infer

export const AppPreviewSetResponseSchema = type({
  data: AppPreviewSetSchema,
  'included?': type(AppPreviewSchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'AppPreviewSetResponse' })

export type AppPreviewSetResponse = typeof AppPreviewSetResponseSchema.infer

export const AppPreviewSetsResponseSchema = type({
  data: type(AppPreviewSetSchema).array(),
  'included?': type(AppPreviewSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'AppPreviewSetsResponse' })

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
}).configure({ ref: 'AppPreviewUpdateRequest' })

export type AppPreviewUpdateRequest = typeof AppPreviewUpdateRequestSchema.infer

export const AppPreviewsResponseSchema = type({
  data: type(AppPreviewSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'AppPreviewsResponse' })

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
}).configure({ ref: 'AppPrice' })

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
}).configure({ ref: 'AppPricePoint' })

export type AppPricePoint = typeof AppPricePointSchema.infer

export const TerritorySchema = type({
  'attributes?': type({ 'currency?': 'string' }),
  id: 'string',
  links: ResourceLinksSchema,
  type: "'territories'",
}).configure({ ref: 'Territory' })

export type Territory = typeof TerritorySchema.infer

export const AppPricePointResponseSchema = type({
  data: AppPricePointSchema,
  'included?': type(TerritorySchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'AppPricePointResponse' })

export type AppPricePointResponse = typeof AppPricePointResponseSchema.infer

export const AppPricePointsResponseSchema = type({
  data: type(AppPricePointSchema).array(),
  'included?': type(TerritorySchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'AppPricePointsResponse' })

export type AppPricePointsResponse = typeof AppPricePointsResponseSchema.infer

export const AppPriceResponseSchema = type({
  data: AppPriceSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'AppPriceResponse' })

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
}).configure({ ref: 'AppPriceTier' })

export type AppPriceTier = typeof AppPriceTierSchema.infer

export const AppPriceTierResponseSchema = type({
  data: AppPriceTierSchema,
  'included?': type(AppPricePointSchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'AppPriceTierResponse' })

export type AppPriceTierResponse = typeof AppPriceTierResponseSchema.infer

export const AppPriceTiersResponseSchema = type({
  data: type(AppPriceTierSchema).array(),
  'included?': type(AppPricePointSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'AppPriceTiersResponse' })

export type AppPriceTiersResponse = typeof AppPriceTiersResponseSchema.infer

export const AppPricesResponseSchema = type({
  data: type(AppPriceSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'AppPricesResponse' })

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
}).configure({ ref: 'BetaGroup' })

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
}).configure({ ref: 'AppStoreVersion' })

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
}).configure({ ref: 'PrereleaseVersion' })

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
}).configure({ ref: 'BetaAppLocalization' })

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
}).configure({ ref: 'Build' })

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
}).configure({ ref: 'BetaLicenseAgreement' })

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
}).configure({ ref: 'BetaAppReviewDetail' })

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
}).configure({ ref: 'EndUserLicenseAgreement' })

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
}).configure({ ref: 'InAppPurchase' })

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
}).configure({ ref: 'GameCenterEnabledVersion' })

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
}).configure({ ref: 'PerfPowerMetric' })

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
}).configure({ ref: 'AppResponse' })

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
}).configure({ ref: 'AppScreenshot' })

export type AppScreenshot = typeof AppScreenshotSchema.infer

export const AppScreenshotCreateRequestSchema = type({
  data: type({
    attributes: type({ fileName: 'string', fileSize: 'number.integer' }),
    relationships: type({
      appScreenshotSet: type({ data: type({ id: 'string', type: "'appScreenshotSets'" }) }),
    }),
    type: "'appScreenshots'",
  }),
}).configure({ ref: 'AppScreenshotCreateRequest' })

export type AppScreenshotCreateRequest = typeof AppScreenshotCreateRequestSchema.infer

export const AppScreenshotResponseSchema = type({
  data: AppScreenshotSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'AppScreenshotResponse' })

export type AppScreenshotResponse = typeof AppScreenshotResponseSchema.infer

export const ScreenshotDisplayTypeSchema = type
  .enumerated(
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
  .configure({ ref: 'ScreenshotDisplayType' })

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
}).configure({ ref: 'AppScreenshotSet' })

export type AppScreenshotSet = typeof AppScreenshotSetSchema.infer

export const AppScreenshotSetAppScreenshotsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'appScreenshots'" })).array(),
}).configure({ ref: 'AppScreenshotSetAppScreenshotsLinkagesRequest' })

export type AppScreenshotSetAppScreenshotsLinkagesRequest =
  typeof AppScreenshotSetAppScreenshotsLinkagesRequestSchema.infer

export const AppScreenshotSetAppScreenshotsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'appScreenshots'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'AppScreenshotSetAppScreenshotsLinkagesResponse' })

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
}).configure({ ref: 'AppScreenshotSetCreateRequest' })

export type AppScreenshotSetCreateRequest = typeof AppScreenshotSetCreateRequestSchema.infer

export const AppScreenshotSetResponseSchema = type({
  data: AppScreenshotSetSchema,
  'included?': type(AppScreenshotSchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'AppScreenshotSetResponse' })

export type AppScreenshotSetResponse = typeof AppScreenshotSetResponseSchema.infer

export const AppScreenshotSetsResponseSchema = type({
  data: type(AppScreenshotSetSchema).array(),
  'included?': type(AppScreenshotSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'AppScreenshotSetsResponse' })

export type AppScreenshotSetsResponse = typeof AppScreenshotSetsResponseSchema.infer

export const AppScreenshotUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'sourceFileChecksum?': 'string', 'uploaded?': 'boolean' }),
    id: 'string',
    type: "'appScreenshots'",
  }),
}).configure({ ref: 'AppScreenshotUpdateRequest' })

export type AppScreenshotUpdateRequest = typeof AppScreenshotUpdateRequestSchema.infer

export const AppScreenshotsResponseSchema = type({
  data: type(AppScreenshotSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'AppScreenshotsResponse' })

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
}).configure({ ref: 'AppStoreReviewAttachment' })

export type AppStoreReviewAttachment = typeof AppStoreReviewAttachmentSchema.infer

export const AppStoreReviewAttachmentCreateRequestSchema = type({
  data: type({
    attributes: type({ fileName: 'string', fileSize: 'number.integer' }),
    relationships: type({
      appStoreReviewDetail: type({ data: type({ id: 'string', type: "'appStoreReviewDetails'" }) }),
    }),
    type: "'appStoreReviewAttachments'",
  }),
}).configure({ ref: 'AppStoreReviewAttachmentCreateRequest' })

export type AppStoreReviewAttachmentCreateRequest =
  typeof AppStoreReviewAttachmentCreateRequestSchema.infer

export const AppStoreReviewAttachmentResponseSchema = type({
  data: AppStoreReviewAttachmentSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'AppStoreReviewAttachmentResponse' })

export type AppStoreReviewAttachmentResponse = typeof AppStoreReviewAttachmentResponseSchema.infer

export const AppStoreReviewAttachmentUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'sourceFileChecksum?': 'string', 'uploaded?': 'boolean' }),
    id: 'string',
    type: "'appStoreReviewAttachments'",
  }),
}).configure({ ref: 'AppStoreReviewAttachmentUpdateRequest' })

export type AppStoreReviewAttachmentUpdateRequest =
  typeof AppStoreReviewAttachmentUpdateRequestSchema.infer

export const AppStoreReviewAttachmentsResponseSchema = type({
  data: type(AppStoreReviewAttachmentSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'AppStoreReviewAttachmentsResponse' })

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
}).configure({ ref: 'AppStoreReviewDetail' })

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
}).configure({ ref: 'AppStoreReviewDetailCreateRequest' })

export type AppStoreReviewDetailCreateRequest = typeof AppStoreReviewDetailCreateRequestSchema.infer

export const AppStoreReviewDetailResponseSchema = type({
  data: AppStoreReviewDetailSchema,
  'included?': type(AppStoreReviewAttachmentSchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'AppStoreReviewDetailResponse' })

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
}).configure({ ref: 'AppStoreReviewDetailUpdateRequest' })

export type AppStoreReviewDetailUpdateRequest = typeof AppStoreReviewDetailUpdateRequestSchema.infer

export const AppStoreVersionBuildLinkageRequestSchema = type({
  data: type({ id: 'string', type: "'builds'" }),
}).configure({ ref: 'AppStoreVersionBuildLinkageRequest' })

export type AppStoreVersionBuildLinkageRequest =
  typeof AppStoreVersionBuildLinkageRequestSchema.infer

export const AppStoreVersionBuildLinkageResponseSchema = type({
  data: type({ id: 'string', type: "'builds'" }),
  links: DocumentLinksSchema,
}).configure({ ref: 'AppStoreVersionBuildLinkageResponse' })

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
}).configure({ ref: 'AppStoreVersionCreateRequest' })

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
}).configure({ ref: 'AppStoreVersionLocalization' })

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
}).configure({ ref: 'AppStoreVersionLocalizationCreateRequest' })

export type AppStoreVersionLocalizationCreateRequest =
  typeof AppStoreVersionLocalizationCreateRequestSchema.infer

export const AppStoreVersionLocalizationResponseSchema = type({
  data: AppStoreVersionLocalizationSchema,
  'included?': type(type(AppScreenshotSetSchema).or(AppPreviewSetSchema)).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'AppStoreVersionLocalizationResponse' })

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
}).configure({ ref: 'AppStoreVersionLocalizationUpdateRequest' })

export type AppStoreVersionLocalizationUpdateRequest =
  typeof AppStoreVersionLocalizationUpdateRequestSchema.infer

export const AppStoreVersionLocalizationsResponseSchema = type({
  data: type(AppStoreVersionLocalizationSchema).array(),
  'included?': type(type(AppScreenshotSetSchema).or(AppPreviewSetSchema)).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'AppStoreVersionLocalizationsResponse' })

export type AppStoreVersionLocalizationsResponse =
  typeof AppStoreVersionLocalizationsResponseSchema.infer

export const PhasedReleaseStateSchema = type(
  "'INACTIVE' | 'ACTIVE' | 'PAUSED' | 'COMPLETE'",
).configure({ ref: 'PhasedReleaseState' })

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
}).configure({ ref: 'AppStoreVersionPhasedRelease' })

export type AppStoreVersionPhasedRelease = typeof AppStoreVersionPhasedReleaseSchema.infer

export const AppStoreVersionPhasedReleaseCreateRequestSchema = type({
  data: type({
    'attributes?': type({ 'phasedReleaseState?': PhasedReleaseStateSchema }),
    relationships: type({
      appStoreVersion: type({ data: type({ id: 'string', type: "'appStoreVersions'" }) }),
    }),
    type: "'appStoreVersionPhasedReleases'",
  }),
}).configure({ ref: 'AppStoreVersionPhasedReleaseCreateRequest' })

export type AppStoreVersionPhasedReleaseCreateRequest =
  typeof AppStoreVersionPhasedReleaseCreateRequestSchema.infer

export const AppStoreVersionPhasedReleaseResponseSchema = type({
  data: AppStoreVersionPhasedReleaseSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'AppStoreVersionPhasedReleaseResponse' })

export type AppStoreVersionPhasedReleaseResponse =
  typeof AppStoreVersionPhasedReleaseResponseSchema.infer

export const AppStoreVersionPhasedReleaseUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'phasedReleaseState?': PhasedReleaseStateSchema }),
    id: 'string',
    type: "'appStoreVersionPhasedReleases'",
  }),
}).configure({ ref: 'AppStoreVersionPhasedReleaseUpdateRequest' })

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
}).configure({ ref: 'RoutingAppCoverage' })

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
}).configure({ ref: 'AppStoreVersionSubmission' })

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
}).configure({ ref: 'IdfaDeclaration' })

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
}).configure({ ref: 'AppStoreVersionResponse' })

export type AppStoreVersionResponse = typeof AppStoreVersionResponseSchema.infer

export const AppStoreVersionSubmissionCreateRequestSchema = type({
  data: type({
    relationships: type({
      appStoreVersion: type({ data: type({ id: 'string', type: "'appStoreVersions'" }) }),
    }),
    type: "'appStoreVersionSubmissions'",
  }),
}).configure({ ref: 'AppStoreVersionSubmissionCreateRequest' })

export type AppStoreVersionSubmissionCreateRequest =
  typeof AppStoreVersionSubmissionCreateRequestSchema.infer

export const AppStoreVersionSubmissionResponseSchema = type({
  data: AppStoreVersionSubmissionSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'AppStoreVersionSubmissionResponse' })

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
}).configure({ ref: 'AppStoreVersionUpdateRequest' })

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
}).configure({ ref: 'AppStoreVersionsResponse' })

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
}).configure({ ref: 'AppUpdateRequest' })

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
}).configure({ ref: 'AppsResponse' })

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
}).configure({ ref: 'BetaAppLocalizationCreateRequest' })

export type BetaAppLocalizationCreateRequest = typeof BetaAppLocalizationCreateRequestSchema.infer

export const BetaAppLocalizationResponseSchema = type({
  data: BetaAppLocalizationSchema,
  'included?': type(AppSchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'BetaAppLocalizationResponse' })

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
}).configure({ ref: 'BetaAppLocalizationUpdateRequest' })

export type BetaAppLocalizationUpdateRequest = typeof BetaAppLocalizationUpdateRequestSchema.infer

export const BetaAppLocalizationsResponseSchema = type({
  data: type(BetaAppLocalizationSchema).array(),
  'included?': type(AppSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BetaAppLocalizationsResponse' })

export type BetaAppLocalizationsResponse = typeof BetaAppLocalizationsResponseSchema.infer

export const BetaAppReviewDetailResponseSchema = type({
  data: BetaAppReviewDetailSchema,
  'included?': type(AppSchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'BetaAppReviewDetailResponse' })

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
}).configure({ ref: 'BetaAppReviewDetailUpdateRequest' })

export type BetaAppReviewDetailUpdateRequest = typeof BetaAppReviewDetailUpdateRequestSchema.infer

export const BetaAppReviewDetailsResponseSchema = type({
  data: type(BetaAppReviewDetailSchema).array(),
  'included?': type(AppSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BetaAppReviewDetailsResponse' })

export type BetaAppReviewDetailsResponse = typeof BetaAppReviewDetailsResponseSchema.infer

export const BetaReviewStateSchema = type(
  "'WAITING_FOR_REVIEW' | 'IN_REVIEW' | 'REJECTED' | 'APPROVED'",
).configure({ ref: 'BetaReviewState' })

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
}).configure({ ref: 'BetaAppReviewSubmission' })

export type BetaAppReviewSubmission = typeof BetaAppReviewSubmissionSchema.infer

export const BetaAppReviewSubmissionCreateRequestSchema = type({
  data: type({
    relationships: type({ build: type({ data: type({ id: 'string', type: "'builds'" }) }) }),
    type: "'betaAppReviewSubmissions'",
  }),
}).configure({ ref: 'BetaAppReviewSubmissionCreateRequest' })

export type BetaAppReviewSubmissionCreateRequest =
  typeof BetaAppReviewSubmissionCreateRequestSchema.infer

export const BetaAppReviewSubmissionResponseSchema = type({
  data: BetaAppReviewSubmissionSchema,
  'included?': type(BuildSchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'BetaAppReviewSubmissionResponse' })

export type BetaAppReviewSubmissionResponse = typeof BetaAppReviewSubmissionResponseSchema.infer

export const BetaAppReviewSubmissionsResponseSchema = type({
  data: type(BetaAppReviewSubmissionSchema).array(),
  'included?': type(BuildSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BetaAppReviewSubmissionsResponse' })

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
}).configure({ ref: 'BetaBuildLocalization' })

export type BetaBuildLocalization = typeof BetaBuildLocalizationSchema.infer

export const BetaBuildLocalizationCreateRequestSchema = type({
  data: type({
    attributes: type({ locale: 'string', 'whatsNew?': 'string' }),
    relationships: type({ build: type({ data: type({ id: 'string', type: "'builds'" }) }) }),
    type: "'betaBuildLocalizations'",
  }),
}).configure({ ref: 'BetaBuildLocalizationCreateRequest' })

export type BetaBuildLocalizationCreateRequest =
  typeof BetaBuildLocalizationCreateRequestSchema.infer

export const BetaBuildLocalizationResponseSchema = type({
  data: BetaBuildLocalizationSchema,
  'included?': type(BuildSchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'BetaBuildLocalizationResponse' })

export type BetaBuildLocalizationResponse = typeof BetaBuildLocalizationResponseSchema.infer

export const BetaBuildLocalizationUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'whatsNew?': 'string' }),
    id: 'string',
    type: "'betaBuildLocalizations'",
  }),
}).configure({ ref: 'BetaBuildLocalizationUpdateRequest' })

export type BetaBuildLocalizationUpdateRequest =
  typeof BetaBuildLocalizationUpdateRequestSchema.infer

export const BetaBuildLocalizationsResponseSchema = type({
  data: type(BetaBuildLocalizationSchema).array(),
  'included?': type(BuildSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BetaBuildLocalizationsResponse' })

export type BetaBuildLocalizationsResponse = typeof BetaBuildLocalizationsResponseSchema.infer

export const BetaGroupBetaTestersLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
}).configure({ ref: 'BetaGroupBetaTestersLinkagesRequest' })

export type BetaGroupBetaTestersLinkagesRequest =
  typeof BetaGroupBetaTestersLinkagesRequestSchema.infer

export const BetaGroupBetaTestersLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BetaGroupBetaTestersLinkagesResponse' })

export type BetaGroupBetaTestersLinkagesResponse =
  typeof BetaGroupBetaTestersLinkagesResponseSchema.infer

export const BetaGroupBuildsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'builds'" })).array(),
}).configure({ ref: 'BetaGroupBuildsLinkagesRequest' })

export type BetaGroupBuildsLinkagesRequest = typeof BetaGroupBuildsLinkagesRequestSchema.infer

export const BetaGroupBuildsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'builds'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BetaGroupBuildsLinkagesResponse' })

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
}).configure({ ref: 'BetaGroupCreateRequest' })

export type BetaGroupCreateRequest = typeof BetaGroupCreateRequestSchema.infer

export const BetaInviteTypeSchema = type("'EMAIL' | 'PUBLIC_LINK'").configure({
  ref: 'BetaInviteType',
})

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
}).configure({ ref: 'BetaTester' })

export type BetaTester = typeof BetaTesterSchema.infer

export const BetaGroupResponseSchema = type({
  data: BetaGroupSchema,
  'included?': type(type(type(AppSchema).or(BuildSchema)).or(BetaTesterSchema)).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'BetaGroupResponse' })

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
}).configure({ ref: 'BetaGroupUpdateRequest' })

export type BetaGroupUpdateRequest = typeof BetaGroupUpdateRequestSchema.infer

export const BetaGroupsResponseSchema = type({
  data: type(BetaGroupSchema).array(),
  'included?': type(type(type(AppSchema).or(BuildSchema)).or(BetaTesterSchema)).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BetaGroupsResponse' })

export type BetaGroupsResponse = typeof BetaGroupsResponseSchema.infer

export const BetaLicenseAgreementResponseSchema = type({
  data: BetaLicenseAgreementSchema,
  'included?': type(AppSchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'BetaLicenseAgreementResponse' })

export type BetaLicenseAgreementResponse = typeof BetaLicenseAgreementResponseSchema.infer

export const BetaLicenseAgreementUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'agreementText?': 'string' }),
    id: 'string',
    type: "'betaLicenseAgreements'",
  }),
}).configure({ ref: 'BetaLicenseAgreementUpdateRequest' })

export type BetaLicenseAgreementUpdateRequest = typeof BetaLicenseAgreementUpdateRequestSchema.infer

export const BetaLicenseAgreementsResponseSchema = type({
  data: type(BetaLicenseAgreementSchema).array(),
  'included?': type(AppSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BetaLicenseAgreementsResponse' })

export type BetaLicenseAgreementsResponse = typeof BetaLicenseAgreementsResponseSchema.infer

export const BetaTesterAppsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'apps'" })).array(),
}).configure({ ref: 'BetaTesterAppsLinkagesRequest' })

export type BetaTesterAppsLinkagesRequest = typeof BetaTesterAppsLinkagesRequestSchema.infer

export const BetaTesterAppsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'apps'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BetaTesterAppsLinkagesResponse' })

export type BetaTesterAppsLinkagesResponse = typeof BetaTesterAppsLinkagesResponseSchema.infer

export const BetaTesterBetaGroupsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'betaGroups'" })).array(),
}).configure({ ref: 'BetaTesterBetaGroupsLinkagesRequest' })

export type BetaTesterBetaGroupsLinkagesRequest =
  typeof BetaTesterBetaGroupsLinkagesRequestSchema.infer

export const BetaTesterBetaGroupsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'betaGroups'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BetaTesterBetaGroupsLinkagesResponse' })

export type BetaTesterBetaGroupsLinkagesResponse =
  typeof BetaTesterBetaGroupsLinkagesResponseSchema.infer

export const BetaTesterBuildsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'builds'" })).array(),
}).configure({ ref: 'BetaTesterBuildsLinkagesRequest' })

export type BetaTesterBuildsLinkagesRequest = typeof BetaTesterBuildsLinkagesRequestSchema.infer

export const BetaTesterBuildsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'builds'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BetaTesterBuildsLinkagesResponse' })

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
}).configure({ ref: 'BetaTesterCreateRequest' })

export type BetaTesterCreateRequest = typeof BetaTesterCreateRequestSchema.infer

export const BetaTesterInvitationSchema = type({
  id: 'string',
  links: ResourceLinksSchema,
  type: "'betaTesterInvitations'",
}).configure({ ref: 'BetaTesterInvitation' })

export type BetaTesterInvitation = typeof BetaTesterInvitationSchema.infer

export const BetaTesterInvitationCreateRequestSchema = type({
  data: type({
    relationships: type({
      app: type({ data: type({ id: 'string', type: "'apps'" }) }),
      betaTester: type({ data: type({ id: 'string', type: "'betaTesters'" }) }),
    }),
    type: "'betaTesterInvitations'",
  }),
}).configure({ ref: 'BetaTesterInvitationCreateRequest' })

export type BetaTesterInvitationCreateRequest = typeof BetaTesterInvitationCreateRequestSchema.infer

export const BetaTesterInvitationResponseSchema = type({
  data: BetaTesterInvitationSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'BetaTesterInvitationResponse' })

export type BetaTesterInvitationResponse = typeof BetaTesterInvitationResponseSchema.infer

export const BetaTesterResponseSchema = type({
  data: BetaTesterSchema,
  'included?': type(type(type(AppSchema).or(BetaGroupSchema)).or(BuildSchema)).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'BetaTesterResponse' })

export type BetaTesterResponse = typeof BetaTesterResponseSchema.infer

export const BetaTestersResponseSchema = type({
  data: type(BetaTesterSchema).array(),
  'included?': type(type(type(AppSchema).or(BetaGroupSchema)).or(BuildSchema)).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BetaTestersResponse' })

export type BetaTestersResponse = typeof BetaTestersResponseSchema.infer

export const BuildAppEncryptionDeclarationLinkageRequestSchema = type({
  data: type({ id: 'string', type: "'appEncryptionDeclarations'" }),
}).configure({ ref: 'BuildAppEncryptionDeclarationLinkageRequest' })

export type BuildAppEncryptionDeclarationLinkageRequest =
  typeof BuildAppEncryptionDeclarationLinkageRequestSchema.infer

export const BuildAppEncryptionDeclarationLinkageResponseSchema = type({
  data: type({ id: 'string', type: "'appEncryptionDeclarations'" }),
  links: DocumentLinksSchema,
}).configure({ ref: 'BuildAppEncryptionDeclarationLinkageResponse' })

export type BuildAppEncryptionDeclarationLinkageResponse =
  typeof BuildAppEncryptionDeclarationLinkageResponseSchema.infer

export const ExternalBetaStateSchema = type(
  "'PROCESSING' | 'PROCESSING_EXCEPTION' | 'MISSING_EXPORT_COMPLIANCE' | 'READY_FOR_BETA_TESTING' | 'IN_BETA_TESTING' | 'EXPIRED' | 'READY_FOR_BETA_SUBMISSION' | 'IN_EXPORT_COMPLIANCE_REVIEW' | 'WAITING_FOR_BETA_REVIEW' | 'IN_BETA_REVIEW' | 'BETA_REJECTED' | 'BETA_APPROVED'",
).configure({ ref: 'ExternalBetaState' })

export type ExternalBetaState = typeof ExternalBetaStateSchema.infer

export const InternalBetaStateSchema = type(
  "'PROCESSING' | 'PROCESSING_EXCEPTION' | 'MISSING_EXPORT_COMPLIANCE' | 'READY_FOR_BETA_TESTING' | 'IN_BETA_TESTING' | 'EXPIRED' | 'IN_EXPORT_COMPLIANCE_REVIEW'",
).configure({ ref: 'InternalBetaState' })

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
}).configure({ ref: 'BuildBetaDetail' })

export type BuildBetaDetail = typeof BuildBetaDetailSchema.infer

export const BuildBetaDetailResponseSchema = type({
  data: BuildBetaDetailSchema,
  'included?': type(BuildSchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'BuildBetaDetailResponse' })

export type BuildBetaDetailResponse = typeof BuildBetaDetailResponseSchema.infer

export const BuildBetaDetailUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'autoNotifyEnabled?': 'boolean' }),
    id: 'string',
    type: "'buildBetaDetails'",
  }),
}).configure({ ref: 'BuildBetaDetailUpdateRequest' })

export type BuildBetaDetailUpdateRequest = typeof BuildBetaDetailUpdateRequestSchema.infer

export const BuildBetaDetailsResponseSchema = type({
  data: type(BuildBetaDetailSchema).array(),
  'included?': type(BuildSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BuildBetaDetailsResponse' })

export type BuildBetaDetailsResponse = typeof BuildBetaDetailsResponseSchema.infer

export const BuildBetaGroupsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'betaGroups'" })).array(),
}).configure({ ref: 'BuildBetaGroupsLinkagesRequest' })

export type BuildBetaGroupsLinkagesRequest = typeof BuildBetaGroupsLinkagesRequestSchema.infer

export const BuildBetaNotificationSchema = type({
  id: 'string',
  links: ResourceLinksSchema,
  type: "'buildBetaNotifications'",
}).configure({ ref: 'BuildBetaNotification' })

export type BuildBetaNotification = typeof BuildBetaNotificationSchema.infer

export const BuildBetaNotificationCreateRequestSchema = type({
  data: type({
    relationships: type({ build: type({ data: type({ id: 'string', type: "'builds'" }) }) }),
    type: "'buildBetaNotifications'",
  }),
}).configure({ ref: 'BuildBetaNotificationCreateRequest' })

export type BuildBetaNotificationCreateRequest =
  typeof BuildBetaNotificationCreateRequestSchema.infer

export const BuildBetaNotificationResponseSchema = type({
  data: BuildBetaNotificationSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'BuildBetaNotificationResponse' })

export type BuildBetaNotificationResponse = typeof BuildBetaNotificationResponseSchema.infer

export const IconAssetTypeSchema = type(
  "'APP_STORE' | 'MESSAGES_APP_STORE' | 'WATCH_APP_STORE' | 'TV_OS_HOME_SCREEN' | 'TV_OS_TOP_SHELF'",
).configure({ ref: 'IconAssetType' })

export type IconAssetType = typeof IconAssetTypeSchema.infer

export const BuildIconSchema = type({
  'attributes?': type({ 'iconAsset?': ImageAssetSchema, 'iconType?': IconAssetTypeSchema }),
  id: 'string',
  links: ResourceLinksSchema,
  type: "'buildIcons'",
}).configure({ ref: 'BuildIcon' })

export type BuildIcon = typeof BuildIconSchema.infer

export const BuildIconsResponseSchema = type({
  data: type(BuildIconSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BuildIconsResponse' })

export type BuildIconsResponse = typeof BuildIconsResponseSchema.infer

export const BuildIndividualTestersLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
}).configure({ ref: 'BuildIndividualTestersLinkagesRequest' })

export type BuildIndividualTestersLinkagesRequest =
  typeof BuildIndividualTestersLinkagesRequestSchema.infer

export const BuildIndividualTestersLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'betaTesters'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BuildIndividualTestersLinkagesResponse' })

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
}).configure({ ref: 'DiagnosticSignature' })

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
}).configure({ ref: 'BuildResponse' })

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
}).configure({ ref: 'BuildUpdateRequest' })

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
}).configure({ ref: 'BuildsResponse' })

export type BuildsResponse = typeof BuildsResponseSchema.infer

export const BundleIdPlatformSchema = type("'IOS' | 'MAC_OS'").configure({
  ref: 'BundleIdPlatform',
})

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
}).configure({ ref: 'BundleId' })

export type BundleId = typeof BundleIdSchema.infer

export const CapabilityTypeSchema = type
  .enumerated(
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
  .configure({ ref: 'CapabilityType' })

export type CapabilityType = typeof CapabilityTypeSchema.infer

export const CapabilityOptionSchema = type({
  'description?': 'string',
  'enabled?': 'boolean',
  'enabledByDefault?': 'boolean',
  'key?':
    "'XCODE_5' | 'XCODE_6' | 'COMPLETE_PROTECTION' | 'PROTECTED_UNLESS_OPEN' | 'PROTECTED_UNTIL_FIRST_USER_AUTH' | 'PRIMARY_APP_CONSENT'",
  'name?': 'string',
  'supportsWildcard?': 'boolean',
}).configure({ ref: 'CapabilityOption' })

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
}).configure({ ref: 'CapabilitySetting' })

export type CapabilitySetting = typeof CapabilitySettingSchema.infer

export const BundleIdCapabilitySchema = type({
  'attributes?': type({
    'capabilityType?': CapabilityTypeSchema,
    'settings?': type(CapabilitySettingSchema).array(),
  }),
  id: 'string',
  links: ResourceLinksSchema,
  type: "'bundleIdCapabilities'",
}).configure({ ref: 'BundleIdCapability' })

export type BundleIdCapability = typeof BundleIdCapabilitySchema.infer

export const BundleIdCapabilitiesResponseSchema = type({
  data: type(BundleIdCapabilitySchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BundleIdCapabilitiesResponse' })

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
}).configure({ ref: 'BundleIdCapabilityCreateRequest' })

export type BundleIdCapabilityCreateRequest = typeof BundleIdCapabilityCreateRequestSchema.infer

export const BundleIdCapabilityResponseSchema = type({
  data: BundleIdCapabilitySchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'BundleIdCapabilityResponse' })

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
}).configure({ ref: 'BundleIdCapabilityUpdateRequest' })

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
}).configure({ ref: 'BundleIdCreateRequest' })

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
}).configure({ ref: 'Profile' })

export type Profile = typeof ProfileSchema.infer

export const BundleIdResponseSchema = type({
  data: BundleIdSchema,
  'included?': type(type(type(ProfileSchema).or(BundleIdCapabilitySchema)).or(AppSchema)).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'BundleIdResponse' })

export type BundleIdResponse = typeof BundleIdResponseSchema.infer

export const BundleIdUpdateRequestSchema = type({
  data: type({ 'attributes?': type({ 'name?': 'string' }), id: 'string', type: "'bundleIds'" }),
}).configure({ ref: 'BundleIdUpdateRequest' })

export type BundleIdUpdateRequest = typeof BundleIdUpdateRequestSchema.infer

export const BundleIdsResponseSchema = type({
  data: type(BundleIdSchema).array(),
  'included?': type(type(type(ProfileSchema).or(BundleIdCapabilitySchema)).or(AppSchema)).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'BundleIdsResponse' })

export type BundleIdsResponse = typeof BundleIdsResponseSchema.infer

export const CertificateTypeSchema = type(
  "'IOS_DEVELOPMENT' | 'IOS_DISTRIBUTION' | 'MAC_APP_DISTRIBUTION' | 'MAC_INSTALLER_DISTRIBUTION' | 'MAC_APP_DEVELOPMENT' | 'DEVELOPER_ID_KEXT' | 'DEVELOPER_ID_APPLICATION' | 'DEVELOPMENT' | 'DISTRIBUTION'",
).configure({ ref: 'CertificateType' })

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
}).configure({ ref: 'Certificate' })

export type Certificate = typeof CertificateSchema.infer

export const CertificateCreateRequestSchema = type({
  data: type({
    attributes: type({ certificateType: CertificateTypeSchema, csrContent: 'string' }),
    type: "'certificates'",
  }),
}).configure({ ref: 'CertificateCreateRequest' })

export type CertificateCreateRequest = typeof CertificateCreateRequestSchema.infer

export const CertificateResponseSchema = type({
  data: CertificateSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'CertificateResponse' })

export type CertificateResponse = typeof CertificateResponseSchema.infer

export const CertificatesResponseSchema = type({
  data: type(CertificateSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'CertificatesResponse' })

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
}).configure({ ref: 'Device' })

export type Device = typeof DeviceSchema.infer

export const DeviceCreateRequestSchema = type({
  data: type({
    attributes: type({ name: 'string', platform: BundleIdPlatformSchema, udid: 'string' }),
    type: "'devices'",
  }),
}).configure({ ref: 'DeviceCreateRequest' })

export type DeviceCreateRequest = typeof DeviceCreateRequestSchema.infer

export const DeviceResponseSchema = type({
  data: DeviceSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'DeviceResponse' })

export type DeviceResponse = typeof DeviceResponseSchema.infer

export const DeviceUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'name?': 'string', 'status?': "'ENABLED' | 'DISABLED'" }),
    id: 'string',
    type: "'devices'",
  }),
}).configure({ ref: 'DeviceUpdateRequest' })

export type DeviceUpdateRequest = typeof DeviceUpdateRequestSchema.infer

export const DevicesResponseSchema = type({
  data: type(DeviceSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'DevicesResponse' })

export type DevicesResponse = typeof DevicesResponseSchema.infer

export const DiagnosticLogSchema = type({
  id: 'string',
  links: ResourceLinksSchema,
  type: "'diagnosticLogs'",
}).configure({ ref: 'DiagnosticLog' })

export type DiagnosticLog = typeof DiagnosticLogSchema.infer

export const DiagnosticLogsResponseSchema = type({
  data: type(DiagnosticLogSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'DiagnosticLogsResponse' })

export type DiagnosticLogsResponse = typeof DiagnosticLogsResponseSchema.infer

export const DiagnosticSignaturesResponseSchema = type({
  data: type(DiagnosticSignatureSchema).array(),
  'included?': type(DiagnosticLogSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'DiagnosticSignaturesResponse' })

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
}).configure({ ref: 'EndUserLicenseAgreementCreateRequest' })

export type EndUserLicenseAgreementCreateRequest =
  typeof EndUserLicenseAgreementCreateRequestSchema.infer

export const EndUserLicenseAgreementResponseSchema = type({
  data: EndUserLicenseAgreementSchema,
  'included?': type(TerritorySchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'EndUserLicenseAgreementResponse' })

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
}).configure({ ref: 'EndUserLicenseAgreementUpdateRequest' })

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
}).configure({ ref: 'ErrorResponse' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'gameCenterEnabledVersions'" })).array(),
}).configure({ ref: 'GameCenterEnabledVersionCompatibleVersionsLinkagesRequest' })

export type GameCenterEnabledVersionCompatibleVersionsLinkagesRequest =
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema.infer

export const GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'gameCenterEnabledVersions'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'GameCenterEnabledVersionCompatibleVersionsLinkagesResponse' })

export type GameCenterEnabledVersionCompatibleVersionsLinkagesResponse =
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema.infer

export const GameCenterEnabledVersionsResponseSchema = type({
  data: type(GameCenterEnabledVersionSchema).array(),
  'included?': type(GameCenterEnabledVersionSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'GameCenterEnabledVersionsResponse' })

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
}).configure({ ref: 'IdfaDeclarationCreateRequest' })

export type IdfaDeclarationCreateRequest = typeof IdfaDeclarationCreateRequestSchema.infer

export const IdfaDeclarationResponseSchema = type({
  data: IdfaDeclarationSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'IdfaDeclarationResponse' })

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
}).configure({ ref: 'IdfaDeclarationUpdateRequest' })

export type IdfaDeclarationUpdateRequest = typeof IdfaDeclarationUpdateRequestSchema.infer

export const InAppPurchaseResponseSchema = type({
  data: InAppPurchaseSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'InAppPurchaseResponse' })

export type InAppPurchaseResponse = typeof InAppPurchaseResponseSchema.infer

export const InAppPurchasesResponseSchema = type({
  data: type(InAppPurchaseSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'InAppPurchasesResponse' })

export type InAppPurchasesResponse = typeof InAppPurchasesResponseSchema.infer

export const PerfPowerMetricsResponseSchema = type({
  data: type(PerfPowerMetricSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'PerfPowerMetricsResponse' })

export type PerfPowerMetricsResponse = typeof PerfPowerMetricsResponseSchema.infer

export const PreReleaseVersionsResponseSchema = type({
  data: type(PrereleaseVersionSchema).array(),
  'included?': type(type(BuildSchema).or(AppSchema)).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'PreReleaseVersionsResponse' })

export type PreReleaseVersionsResponse = typeof PreReleaseVersionsResponseSchema.infer

export const PrereleaseVersionResponseSchema = type({
  data: PrereleaseVersionSchema,
  'included?': type(type(BuildSchema).or(AppSchema)).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'PrereleaseVersionResponse' })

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
}).configure({ ref: 'ProfileCreateRequest' })

export type ProfileCreateRequest = typeof ProfileCreateRequestSchema.infer

export const ProfileResponseSchema = type({
  data: ProfileSchema,
  'included?': type(type(type(BundleIdSchema).or(DeviceSchema)).or(CertificateSchema)).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'ProfileResponse' })

export type ProfileResponse = typeof ProfileResponseSchema.infer

export const ProfilesResponseSchema = type({
  data: type(ProfileSchema).array(),
  'included?': type(type(type(BundleIdSchema).or(DeviceSchema)).or(CertificateSchema)).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'ProfilesResponse' })

export type ProfilesResponse = typeof ProfilesResponseSchema.infer

export const RoutingAppCoverageCreateRequestSchema = type({
  data: type({
    attributes: type({ fileName: 'string', fileSize: 'number.integer' }),
    relationships: type({
      appStoreVersion: type({ data: type({ id: 'string', type: "'appStoreVersions'" }) }),
    }),
    type: "'routingAppCoverages'",
  }),
}).configure({ ref: 'RoutingAppCoverageCreateRequest' })

export type RoutingAppCoverageCreateRequest = typeof RoutingAppCoverageCreateRequestSchema.infer

export const RoutingAppCoverageResponseSchema = type({
  data: RoutingAppCoverageSchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'RoutingAppCoverageResponse' })

export type RoutingAppCoverageResponse = typeof RoutingAppCoverageResponseSchema.infer

export const RoutingAppCoverageUpdateRequestSchema = type({
  data: type({
    'attributes?': type({ 'sourceFileChecksum?': 'string', 'uploaded?': 'boolean' }),
    id: 'string',
    type: "'routingAppCoverages'",
  }),
}).configure({ ref: 'RoutingAppCoverageUpdateRequest' })

export type RoutingAppCoverageUpdateRequest = typeof RoutingAppCoverageUpdateRequestSchema.infer

export const TerritoriesResponseSchema = type({
  data: type(TerritorySchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'TerritoriesResponse' })

export type TerritoriesResponse = typeof TerritoriesResponseSchema.infer

export const TerritoryResponseSchema = type({
  data: TerritorySchema,
  links: DocumentLinksSchema,
}).configure({ ref: 'TerritoryResponse' })

export type TerritoryResponse = typeof TerritoryResponseSchema.infer

export const UserRoleSchema = type(
  "'ADMIN' | 'FINANCE' | 'TECHNICAL' | 'ACCOUNT_HOLDER' | 'READ_ONLY' | 'SALES' | 'MARKETING' | 'APP_MANAGER' | 'DEVELOPER' | 'ACCESS_TO_REPORTS' | 'CUSTOMER_SUPPORT' | 'CREATE_APPS' | 'CLOUD_MANAGED_DEVELOPER_ID' | 'CLOUD_MANAGED_APP_DISTRIBUTION'",
).configure({ ref: 'UserRole' })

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
}).configure({ ref: 'User' })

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
}).configure({ ref: 'UserInvitation' })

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
}).configure({ ref: 'UserInvitationCreateRequest' })

export type UserInvitationCreateRequest = typeof UserInvitationCreateRequestSchema.infer

export const UserInvitationResponseSchema = type({
  data: UserInvitationSchema,
  'included?': type(AppSchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'UserInvitationResponse' })

export type UserInvitationResponse = typeof UserInvitationResponseSchema.infer

export const UserInvitationsResponseSchema = type({
  data: type(UserInvitationSchema).array(),
  'included?': type(AppSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'UserInvitationsResponse' })

export type UserInvitationsResponse = typeof UserInvitationsResponseSchema.infer

export const UserResponseSchema = type({
  data: UserSchema,
  'included?': type(AppSchema).array(),
  links: DocumentLinksSchema,
}).configure({ ref: 'UserResponse' })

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
}).configure({ ref: 'UserUpdateRequest' })

export type UserUpdateRequest = typeof UserUpdateRequestSchema.infer

export const UserVisibleAppsLinkagesRequestSchema = type({
  data: type(type({ id: 'string', type: "'apps'" })).array(),
}).configure({ ref: 'UserVisibleAppsLinkagesRequest' })

export type UserVisibleAppsLinkagesRequest = typeof UserVisibleAppsLinkagesRequestSchema.infer

export const UserVisibleAppsLinkagesResponseSchema = type({
  data: type(type({ id: 'string', type: "'apps'" })).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'UserVisibleAppsLinkagesResponse' })

export type UserVisibleAppsLinkagesResponse = typeof UserVisibleAppsLinkagesResponseSchema.infer

export const UsersResponseSchema = type({
  data: type(UserSchema).array(),
  'included?': type(AppSchema).array(),
  links: PagedDocumentLinksSchema,
  'meta?': PagingInformationSchema,
}).configure({ ref: 'UsersResponse' })

export type UsersResponse = typeof UsersResponseSchema.infer

export const ItcBearerTokenSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
