import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const KidsAgeBandSchema = v.picklist(['FIVE_AND_UNDER', 'SIX_TO_EIGHT', 'NINE_TO_ELEVEN'])

export type KidsAgeBand = v.InferOutput<typeof KidsAgeBandSchema>

export const ResourceLinksSchema = v.object({ self: v.string() })

export type ResourceLinks = v.InferOutput<typeof ResourceLinksSchema>

export const AgeRatingDeclarationSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        alcoholTobaccoOrDrugUseOrReferences: v.picklist([
          'NONE',
          'INFREQUENT_OR_MILD',
          'FREQUENT_OR_INTENSE',
        ]),
        contests: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        gambling: v.boolean(),
        gamblingAndContests: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
        gamblingSimulated: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        horrorOrFearThemes: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        kidsAgeBand: KidsAgeBandSchema,
        matureOrSuggestiveThemes: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        medicalOrTreatmentInformation: v.picklist([
          'NONE',
          'INFREQUENT_OR_MILD',
          'FREQUENT_OR_INTENSE',
        ]),
        profanityOrCrudeHumor: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        seventeenPlus: v.boolean(),
        sexualContentGraphicAndNudity: v.picklist([
          'NONE',
          'INFREQUENT_OR_MILD',
          'FREQUENT_OR_INTENSE',
        ]),
        sexualContentOrNudity: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        unrestrictedWebAccess: v.boolean(),
        violenceCartoonOrFantasy: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        violenceRealistic: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        violenceRealisticProlongedGraphicOrSadistic: v.picklist([
          'NONE',
          'INFREQUENT_OR_MILD',
          'FREQUENT_OR_INTENSE',
        ]),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('ageRatingDeclarations'),
})

export type AgeRatingDeclaration = v.InferOutput<typeof AgeRatingDeclarationSchema>

export const DocumentLinksSchema = v.object({ self: v.string() })

export type DocumentLinks = v.InferOutput<typeof DocumentLinksSchema>

export const AgeRatingDeclarationResponseSchema = v.object({
  data: AgeRatingDeclarationSchema,
  links: DocumentLinksSchema,
})

export type AgeRatingDeclarationResponse = v.InferOutput<typeof AgeRatingDeclarationResponseSchema>

export const AgeRatingDeclarationUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          alcoholTobaccoOrDrugUseOrReferences: v.picklist([
            'NONE',
            'INFREQUENT_OR_MILD',
            'FREQUENT_OR_INTENSE',
          ]),
          contests: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
          gambling: v.boolean(),
          gamblingAndContests: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
          gamblingSimulated: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
          horrorOrFearThemes: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
          kidsAgeBand: KidsAgeBandSchema,
          matureOrSuggestiveThemes: v.picklist([
            'NONE',
            'INFREQUENT_OR_MILD',
            'FREQUENT_OR_INTENSE',
          ]),
          medicalOrTreatmentInformation: v.picklist([
            'NONE',
            'INFREQUENT_OR_MILD',
            'FREQUENT_OR_INTENSE',
          ]),
          profanityOrCrudeHumor: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
          seventeenPlus: v.boolean(),
          sexualContentGraphicAndNudity: v.picklist([
            'NONE',
            'INFREQUENT_OR_MILD',
            'FREQUENT_OR_INTENSE',
          ]),
          sexualContentOrNudity: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
          unrestrictedWebAccess: v.boolean(),
          violenceCartoonOrFantasy: v.picklist([
            'NONE',
            'INFREQUENT_OR_MILD',
            'FREQUENT_OR_INTENSE',
          ]),
          violenceRealistic: v.picklist(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
          violenceRealisticProlongedGraphicOrSadistic: v.picklist([
            'NONE',
            'INFREQUENT_OR_MILD',
            'FREQUENT_OR_INTENSE',
          ]),
        }),
      ),
    ),
    id: v.string(),
    type: v.literal('ageRatingDeclarations'),
  }),
})

export type AgeRatingDeclarationUpdateRequest = v.InferOutput<
  typeof AgeRatingDeclarationUpdateRequestSchema
>

export const PagingInformationSchema = v.object({
  paging: v.object({
    limit: v.pipe(v.number(), v.integer()),
    total: v.pipe(v.number(), v.integer()),
  }),
})

export type PagingInformation = v.InferOutput<typeof PagingInformationSchema>

export const AppSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        availableInNewTerritories: v.boolean(),
        bundleId: v.string(),
        contentRightsDeclaration: v.picklist([
          'DOES_NOT_USE_THIRD_PARTY_CONTENT',
          'USES_THIRD_PARTY_CONTENT',
        ]),
        isOrEverWasMadeForKids: v.boolean(),
        name: v.string(),
        primaryLocale: v.string(),
        sku: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appInfos: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appInfos') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        appStoreVersions: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appStoreVersions') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        availableTerritories: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('territories') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        betaAppLocalizations: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('betaAppLocalizations') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        betaAppReviewDetail: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('betaAppReviewDetails') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        betaGroups: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        betaLicenseAgreement: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('betaLicenseAgreements') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        builds: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        endUserLicenseAgreement: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('endUserLicenseAgreements') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        gameCenterEnabledVersions: v.partial(
          v.object({
            data: v.array(
              v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') }),
            ),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        inAppPurchases: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('inAppPurchases') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        preOrder: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appPreOrders') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        preReleaseVersions: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('preReleaseVersions') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        prices: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appPrices') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('apps'),
})

export type App = v.InferOutput<typeof AppSchema>

export const AppBetaTestersLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
})

export type AppBetaTestersLinkagesRequest = v.InferOutput<
  typeof AppBetaTestersLinkagesRequestSchema
>

export const PlatformSchema = v.picklist(['IOS', 'MAC_OS', 'TV_OS'])

export type Platform = v.InferOutput<typeof PlatformSchema>

export const AppCategorySchema = v.object({
  attributes: v.optional(v.partial(v.object({ platforms: v.array(PlatformSchema) }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        parent: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appCategories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        subcategories: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appCategories') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appCategories'),
})

export type AppCategory = v.InferOutput<typeof AppCategorySchema>

export const PagedDocumentLinksSchema = v.object({
  first: v.optional(v.string()),
  next: v.optional(v.string()),
  self: v.string(),
})

export type PagedDocumentLinks = v.InferOutput<typeof PagedDocumentLinksSchema>

export const AppCategoriesResponseSchema = v.object({
  data: v.array(AppCategorySchema),
  included: v.optional(v.array(v.union([AppCategorySchema, AppCategorySchema]))),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppCategoriesResponse = v.InferOutput<typeof AppCategoriesResponseSchema>

export const AppCategoryResponseSchema = v.object({
  data: AppCategorySchema,
  included: v.optional(v.array(v.union([AppCategorySchema, AppCategorySchema]))),
  links: DocumentLinksSchema,
})

export type AppCategoryResponse = v.InferOutput<typeof AppCategoryResponseSchema>

export const AppEncryptionDeclarationStateSchema = v.picklist([
  'IN_REVIEW',
  'APPROVED',
  'REJECTED',
  'INVALID',
  'EXPIRED',
])

export type AppEncryptionDeclarationState = v.InferOutput<
  typeof AppEncryptionDeclarationStateSchema
>

export const AppEncryptionDeclarationSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        appEncryptionDeclarationState: AppEncryptionDeclarationStateSchema,
        availableOnFrenchStore: v.boolean(),
        codeValue: v.string(),
        containsProprietaryCryptography: v.boolean(),
        containsThirdPartyCryptography: v.boolean(),
        documentName: v.string(),
        documentType: v.string(),
        documentUrl: v.string(),
        exempt: v.boolean(),
        platform: PlatformSchema,
        uploadedDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        usesEncryption: v.boolean(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appEncryptionDeclarations'),
})

export type AppEncryptionDeclaration = v.InferOutput<typeof AppEncryptionDeclarationSchema>

export const AppEncryptionDeclarationBuildsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
})

export type AppEncryptionDeclarationBuildsLinkagesRequest = v.InferOutput<
  typeof AppEncryptionDeclarationBuildsLinkagesRequestSchema
>

export const AppEncryptionDeclarationResponseSchema = v.object({
  data: AppEncryptionDeclarationSchema,
  included: v.optional(v.array(AppSchema)),
  links: DocumentLinksSchema,
})

export type AppEncryptionDeclarationResponse = v.InferOutput<
  typeof AppEncryptionDeclarationResponseSchema
>

export const AppEncryptionDeclarationsResponseSchema = v.object({
  data: v.array(AppEncryptionDeclarationSchema),
  included: v.optional(v.array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppEncryptionDeclarationsResponse = v.InferOutput<
  typeof AppEncryptionDeclarationsResponseSchema
>

export const AppStoreAgeRatingSchema = v.picklist([
  'FOUR_PLUS',
  'NINE_PLUS',
  'TWELVE_PLUS',
  'SEVENTEEN_PLUS',
])

export type AppStoreAgeRating = v.InferOutput<typeof AppStoreAgeRatingSchema>

export const AppStoreVersionStateSchema = v.picklist([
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
])

export type AppStoreVersionState = v.InferOutput<typeof AppStoreVersionStateSchema>

export const BrazilAgeRatingSchema = v.picklist([
  'L',
  'TEN',
  'TWELVE',
  'FOURTEEN',
  'SIXTEEN',
  'EIGHTEEN',
])

export type BrazilAgeRating = v.InferOutput<typeof BrazilAgeRatingSchema>

export const AppInfoSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        appStoreAgeRating: AppStoreAgeRatingSchema,
        appStoreState: AppStoreVersionStateSchema,
        brazilAgeRating: BrazilAgeRatingSchema,
        kidsAgeBand: KidsAgeBandSchema,
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        ageRatingDeclaration: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('ageRatingDeclarations') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        appInfoLocalizations: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appInfoLocalizations') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        primaryCategory: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appCategories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        primarySubcategoryOne: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appCategories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        primarySubcategoryTwo: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appCategories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        secondaryCategory: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appCategories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        secondarySubcategoryOne: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appCategories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        secondarySubcategoryTwo: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appCategories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appInfos'),
})

export type AppInfo = v.InferOutput<typeof AppInfoSchema>

export const AppInfoLocalizationSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        locale: v.string(),
        name: v.string(),
        privacyPolicyText: v.string(),
        privacyPolicyUrl: v.string(),
        subtitle: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appInfo: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appInfos') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appInfoLocalizations'),
})

export type AppInfoLocalization = v.InferOutput<typeof AppInfoLocalizationSchema>

export const AppInfoLocalizationCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      locale: v.string(),
      name: v.optional(v.string()),
      privacyPolicyText: v.optional(v.string()),
      privacyPolicyUrl: v.optional(v.string()),
      subtitle: v.optional(v.string()),
    }),
    relationships: v.object({
      appInfo: v.object({ data: v.object({ id: v.string(), type: v.literal('appInfos') }) }),
    }),
    type: v.literal('appInfoLocalizations'),
  }),
})

export type AppInfoLocalizationCreateRequest = v.InferOutput<
  typeof AppInfoLocalizationCreateRequestSchema
>

export const AppInfoLocalizationResponseSchema = v.object({
  data: AppInfoLocalizationSchema,
  links: DocumentLinksSchema,
})

export type AppInfoLocalizationResponse = v.InferOutput<typeof AppInfoLocalizationResponseSchema>

export const AppInfoLocalizationUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          name: v.string(),
          privacyPolicyText: v.string(),
          privacyPolicyUrl: v.string(),
          subtitle: v.string(),
        }),
      ),
    ),
    id: v.string(),
    type: v.literal('appInfoLocalizations'),
  }),
})

export type AppInfoLocalizationUpdateRequest = v.InferOutput<
  typeof AppInfoLocalizationUpdateRequestSchema
>

export const AppInfoLocalizationsResponseSchema = v.object({
  data: v.array(AppInfoLocalizationSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppInfoLocalizationsResponse = v.InferOutput<typeof AppInfoLocalizationsResponseSchema>

export const AppInfoResponseSchema = v.object({
  data: AppInfoSchema,
  included: v.optional(
    v.array(
      v.union([
        AppInfoLocalizationSchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
      ]),
    ),
  ),
  links: DocumentLinksSchema,
})

export type AppInfoResponse = v.InferOutput<typeof AppInfoResponseSchema>

export const AppInfoUpdateRequestSchema = v.object({
  data: v.object({
    id: v.string(),
    relationships: v.optional(
      v.partial(
        v.object({
          primaryCategory: v.partial(
            v.object({ data: v.object({ id: v.string(), type: v.literal('appCategories') }) }),
          ),
          primarySubcategoryOne: v.partial(
            v.object({ data: v.object({ id: v.string(), type: v.literal('appCategories') }) }),
          ),
          primarySubcategoryTwo: v.partial(
            v.object({ data: v.object({ id: v.string(), type: v.literal('appCategories') }) }),
          ),
          secondaryCategory: v.partial(
            v.object({ data: v.object({ id: v.string(), type: v.literal('appCategories') }) }),
          ),
          secondarySubcategoryOne: v.partial(
            v.object({ data: v.object({ id: v.string(), type: v.literal('appCategories') }) }),
          ),
          secondarySubcategoryTwo: v.partial(
            v.object({ data: v.object({ id: v.string(), type: v.literal('appCategories') }) }),
          ),
        }),
      ),
    ),
    type: v.literal('appInfos'),
  }),
})

export type AppInfoUpdateRequest = v.InferOutput<typeof AppInfoUpdateRequestSchema>

export const AppInfosResponseSchema = v.object({
  data: v.array(AppInfoSchema),
  included: v.optional(
    v.array(
      v.union([
        AppInfoLocalizationSchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
      ]),
    ),
  ),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppInfosResponse = v.InferOutput<typeof AppInfosResponseSchema>

export const AppMediaStateErrorSchema = v.partial(
  v.object({ code: v.string(), description: v.string() }),
)

export type AppMediaStateError = v.InferOutput<typeof AppMediaStateErrorSchema>

export const AppMediaAssetStateSchema = v.partial(
  v.object({
    errors: v.array(AppMediaStateErrorSchema),
    state: v.picklist(['AWAITING_UPLOAD', 'UPLOAD_COMPLETE', 'COMPLETE', 'FAILED']),
    warnings: v.array(AppMediaStateErrorSchema),
  }),
)

export type AppMediaAssetState = v.InferOutput<typeof AppMediaAssetStateSchema>

export const AppPreOrderSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        appReleaseDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        preOrderAvailableDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appPreOrders'),
})

export type AppPreOrder = v.InferOutput<typeof AppPreOrderSchema>

export const AppPreOrderCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          appReleaseDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    relationships: v.object({
      app: v.object({ data: v.object({ id: v.string(), type: v.literal('apps') }) }),
    }),
    type: v.literal('appPreOrders'),
  }),
})

export type AppPreOrderCreateRequest = v.InferOutput<typeof AppPreOrderCreateRequestSchema>

export const AppPreOrderResponseSchema = v.object({
  data: AppPreOrderSchema,
  links: DocumentLinksSchema,
})

export type AppPreOrderResponse = v.InferOutput<typeof AppPreOrderResponseSchema>

export const AppPreOrderUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          appReleaseDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    id: v.string(),
    type: v.literal('appPreOrders'),
  }),
})

export type AppPreOrderUpdateRequest = v.InferOutput<typeof AppPreOrderUpdateRequestSchema>

export const ImageAssetSchema = v.partial(
  v.object({
    height: v.pipe(v.number(), v.integer()),
    templateUrl: v.string(),
    width: v.pipe(v.number(), v.integer()),
  }),
)

export type ImageAsset = v.InferOutput<typeof ImageAssetSchema>

export const UploadOperationHeaderSchema = v.partial(
  v.object({ name: v.string(), value: v.string() }),
)

export type UploadOperationHeader = v.InferOutput<typeof UploadOperationHeaderSchema>

export const UploadOperationSchema = v.partial(
  v.object({
    length: v.pipe(v.number(), v.integer()),
    method: v.string(),
    offset: v.pipe(v.number(), v.integer()),
    requestHeaders: v.array(UploadOperationHeaderSchema),
    url: v.string(),
  }),
)

export type UploadOperation = v.InferOutput<typeof UploadOperationSchema>

export const AppPreviewSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        assetDeliveryState: AppMediaAssetStateSchema,
        fileName: v.string(),
        fileSize: v.pipe(v.number(), v.integer()),
        mimeType: v.string(),
        previewFrameTimeCode: v.string(),
        previewImage: ImageAssetSchema,
        sourceFileChecksum: v.string(),
        uploadOperations: v.array(UploadOperationSchema),
        videoUrl: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appPreviewSet: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appPreviewSets') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appPreviews'),
})

export type AppPreview = v.InferOutput<typeof AppPreviewSchema>

export const AppPreviewCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      fileName: v.string(),
      fileSize: v.pipe(v.number(), v.integer()),
      mimeType: v.optional(v.string()),
      previewFrameTimeCode: v.optional(v.string()),
    }),
    relationships: v.object({
      appPreviewSet: v.object({
        data: v.object({ id: v.string(), type: v.literal('appPreviewSets') }),
      }),
    }),
    type: v.literal('appPreviews'),
  }),
})

export type AppPreviewCreateRequest = v.InferOutput<typeof AppPreviewCreateRequestSchema>

export const AppPreviewResponseSchema = v.object({
  data: AppPreviewSchema,
  links: DocumentLinksSchema,
})

export type AppPreviewResponse = v.InferOutput<typeof AppPreviewResponseSchema>

export const PreviewTypeSchema = v.picklist([
  'IPHONE_65',
  'IPHONE_58',
  'IPHONE_55',
  'IPHONE_47',
  'IPHONE_40',
  'IPHONE_35',
  'IPAD_PRO_3GEN_129',
  'IPAD_PRO_3GEN_11',
  'IPAD_PRO_129',
  'IPAD_105',
  'IPAD_97',
  'DESKTOP',
  'WATCH_SERIES_4',
  'WATCH_SERIES_3',
  'APPLE_TV',
])

export type PreviewType = v.InferOutput<typeof PreviewTypeSchema>

export const AppPreviewSetSchema = v.object({
  attributes: v.optional(v.partial(v.object({ previewType: PreviewTypeSchema }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appPreviews: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appPreviews') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        appStoreVersionLocalization: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersionLocalizations') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appPreviewSets'),
})

export type AppPreviewSet = v.InferOutput<typeof AppPreviewSetSchema>

export const AppPreviewSetAppPreviewsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('appPreviews') })),
})

export type AppPreviewSetAppPreviewsLinkagesRequest = v.InferOutput<
  typeof AppPreviewSetAppPreviewsLinkagesRequestSchema
>

export const AppPreviewSetAppPreviewsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('appPreviews') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppPreviewSetAppPreviewsLinkagesResponse = v.InferOutput<
  typeof AppPreviewSetAppPreviewsLinkagesResponseSchema
>

export const AppPreviewSetCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ previewType: PreviewTypeSchema }),
    relationships: v.object({
      appStoreVersionLocalization: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersionLocalizations') }),
      }),
    }),
    type: v.literal('appPreviewSets'),
  }),
})

export type AppPreviewSetCreateRequest = v.InferOutput<typeof AppPreviewSetCreateRequestSchema>

export const AppPreviewSetResponseSchema = v.object({
  data: AppPreviewSetSchema,
  included: v.optional(v.array(AppPreviewSchema)),
  links: DocumentLinksSchema,
})

export type AppPreviewSetResponse = v.InferOutput<typeof AppPreviewSetResponseSchema>

export const AppPreviewSetsResponseSchema = v.object({
  data: v.array(AppPreviewSetSchema),
  included: v.optional(v.array(AppPreviewSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppPreviewSetsResponse = v.InferOutput<typeof AppPreviewSetsResponseSchema>

export const AppPreviewUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          previewFrameTimeCode: v.string(),
          sourceFileChecksum: v.string(),
          uploaded: v.boolean(),
        }),
      ),
    ),
    id: v.string(),
    type: v.literal('appPreviews'),
  }),
})

export type AppPreviewUpdateRequest = v.InferOutput<typeof AppPreviewUpdateRequestSchema>

export const AppPreviewsResponseSchema = v.object({
  data: v.array(AppPreviewSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppPreviewsResponse = v.InferOutput<typeof AppPreviewsResponseSchema>

export const AppPriceSchema = v.object({
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        priceTier: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appPriceTiers') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appPrices'),
})

export type AppPrice = v.InferOutput<typeof AppPriceSchema>

export const AppPricePointSchema = v.object({
  attributes: v.optional(v.partial(v.object({ customerPrice: v.string(), proceeds: v.string() }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        priceTier: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appPriceTiers') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        territory: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('territories') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appPricePoints'),
})

export type AppPricePoint = v.InferOutput<typeof AppPricePointSchema>

export const TerritorySchema = v.object({
  attributes: v.optional(v.partial(v.object({ currency: v.string() }))),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('territories'),
})

export type Territory = v.InferOutput<typeof TerritorySchema>

export const AppPricePointResponseSchema = v.object({
  data: AppPricePointSchema,
  included: v.optional(v.array(TerritorySchema)),
  links: DocumentLinksSchema,
})

export type AppPricePointResponse = v.InferOutput<typeof AppPricePointResponseSchema>

export const AppPricePointsResponseSchema = v.object({
  data: v.array(AppPricePointSchema),
  included: v.optional(v.array(TerritorySchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppPricePointsResponse = v.InferOutput<typeof AppPricePointsResponseSchema>

export const AppPriceResponseSchema = v.object({ data: AppPriceSchema, links: DocumentLinksSchema })

export type AppPriceResponse = v.InferOutput<typeof AppPriceResponseSchema>

export const AppPriceTierSchema = v.object({
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        pricePoints: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appPricePoints') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appPriceTiers'),
})

export type AppPriceTier = v.InferOutput<typeof AppPriceTierSchema>

export const AppPriceTierResponseSchema = v.object({
  data: AppPriceTierSchema,
  included: v.optional(v.array(AppPricePointSchema)),
  links: DocumentLinksSchema,
})

export type AppPriceTierResponse = v.InferOutput<typeof AppPriceTierResponseSchema>

export const AppPriceTiersResponseSchema = v.object({
  data: v.array(AppPriceTierSchema),
  included: v.optional(v.array(AppPricePointSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppPriceTiersResponse = v.InferOutput<typeof AppPriceTiersResponseSchema>

export const AppPricesResponseSchema = v.object({
  data: v.array(AppPriceSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppPricesResponse = v.InferOutput<typeof AppPricesResponseSchema>

export const BetaGroupSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        createdDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        feedbackEnabled: v.boolean(),
        isInternalGroup: v.boolean(),
        name: v.string(),
        publicLink: v.string(),
        publicLinkEnabled: v.boolean(),
        publicLinkId: v.string(),
        publicLinkLimit: v.pipe(v.number(), v.integer()),
        publicLinkLimitEnabled: v.boolean(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        betaTesters: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        builds: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('betaGroups'),
})

export type BetaGroup = v.InferOutput<typeof BetaGroupSchema>

export const AppStoreVersionSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        appStoreState: AppStoreVersionStateSchema,
        copyright: v.string(),
        createdDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        downloadable: v.boolean(),
        earliestReleaseDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        platform: PlatformSchema,
        releaseType: v.picklist(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED']),
        usesIdfa: v.boolean(),
        versionString: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        ageRatingDeclaration: v.pipe(
          v.partial(
            v.object({
              data: v.object({ id: v.string(), type: v.literal('ageRatingDeclarations') }),
              links: v.partial(v.object({ related: v.string(), self: v.string() })),
            }),
          ),
          v.metadata({ deprecated: true }),
        ),
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        appStoreReviewDetail: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreReviewDetails') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        appStoreVersionLocalizations: v.partial(
          v.object({
            data: v.array(
              v.object({ id: v.string(), type: v.literal('appStoreVersionLocalizations') }),
            ),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        appStoreVersionPhasedRelease: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersionPhasedReleases') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        appStoreVersionSubmission: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersionSubmissions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        build: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('builds') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        idfaDeclaration: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('idfaDeclarations') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        routingAppCoverage: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('routingAppCoverages') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appStoreVersions'),
})

export type AppStoreVersion = v.InferOutput<typeof AppStoreVersionSchema>

export const PrereleaseVersionSchema = v.object({
  attributes: v.optional(v.partial(v.object({ platform: PlatformSchema, version: v.string() }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        builds: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('preReleaseVersions'),
})

export type PrereleaseVersion = v.InferOutput<typeof PrereleaseVersionSchema>

export const BetaAppLocalizationSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        description: v.string(),
        feedbackEmail: v.string(),
        locale: v.string(),
        marketingUrl: v.string(),
        privacyPolicyUrl: v.string(),
        tvOsPrivacyPolicy: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('betaAppLocalizations'),
})

export type BetaAppLocalization = v.InferOutput<typeof BetaAppLocalizationSchema>

export const BuildSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        expirationDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        expired: v.boolean(),
        iconAssetToken: ImageAssetSchema,
        minOsVersion: v.string(),
        processingState: v.picklist(['PROCESSING', 'FAILED', 'INVALID', 'VALID']),
        uploadedDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        usesNonExemptEncryption: v.boolean(),
        version: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        appEncryptionDeclaration: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appEncryptionDeclarations') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        appStoreVersion: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        betaAppReviewSubmission: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('betaAppReviewSubmissions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        betaBuildLocalizations: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('betaBuildLocalizations') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        buildBetaDetail: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('buildBetaDetails') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        icons: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('buildIcons') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        individualTesters: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        preReleaseVersion: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('preReleaseVersions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('builds'),
})

export type Build = v.InferOutput<typeof BuildSchema>

export const BetaLicenseAgreementSchema = v.object({
  attributes: v.optional(v.partial(v.object({ agreementText: v.string() }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('betaLicenseAgreements'),
})

export type BetaLicenseAgreement = v.InferOutput<typeof BetaLicenseAgreementSchema>

export const BetaAppReviewDetailSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        contactEmail: v.string(),
        contactFirstName: v.string(),
        contactLastName: v.string(),
        contactPhone: v.string(),
        demoAccountName: v.string(),
        demoAccountPassword: v.string(),
        demoAccountRequired: v.boolean(),
        notes: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('betaAppReviewDetails'),
})

export type BetaAppReviewDetail = v.InferOutput<typeof BetaAppReviewDetailSchema>

export const EndUserLicenseAgreementSchema = v.object({
  attributes: v.optional(v.partial(v.object({ agreementText: v.string() }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        territories: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('territories') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('endUserLicenseAgreements'),
})

export type EndUserLicenseAgreement = v.InferOutput<typeof EndUserLicenseAgreementSchema>

export const InAppPurchaseSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        inAppPurchaseType: v.picklist([
          'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
          'NON_CONSUMABLE',
          'CONSUMABLE',
          'NON_RENEWING_SUBSCRIPTION',
          'FREE_SUBSCRIPTION',
        ]),
        productId: v.string(),
        referenceName: v.string(),
        state: v.picklist([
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
        ]),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        apps: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('inAppPurchases'),
})

export type InAppPurchase = v.InferOutput<typeof InAppPurchaseSchema>

export const GameCenterEnabledVersionSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        iconAsset: ImageAssetSchema,
        platform: PlatformSchema,
        versionString: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        compatibleVersions: v.partial(
          v.object({
            data: v.array(
              v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') }),
            ),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('gameCenterEnabledVersions'),
})

export type GameCenterEnabledVersion = v.InferOutput<typeof GameCenterEnabledVersionSchema>

export const PerfPowerMetricSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        deviceType: v.string(),
        metricType: v.picklist([
          'DISK',
          'HANG',
          'BATTERY',
          'LAUNCH',
          'MEMORY',
          'ANIMATION',
          'TERMINATION',
        ]),
        platform: v.literal('IOS'),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('perfPowerMetrics'),
})

export type PerfPowerMetric = v.InferOutput<typeof PerfPowerMetricSchema>

export const AppResponseSchema = v.object({
  data: AppSchema,
  included: v.optional(
    v.array(
      v.union([
        BetaGroupSchema,
        AppStoreVersionSchema,
        PrereleaseVersionSchema,
        BetaAppLocalizationSchema,
        BuildSchema,
        BetaLicenseAgreementSchema,
        BetaAppReviewDetailSchema,
        AppInfoSchema,
        EndUserLicenseAgreementSchema,
        AppPreOrderSchema,
        AppPriceSchema,
        TerritorySchema,
        InAppPurchaseSchema,
        GameCenterEnabledVersionSchema,
        PerfPowerMetricSchema,
      ]),
    ),
  ),
  links: DocumentLinksSchema,
})

export type AppResponse = v.InferOutput<typeof AppResponseSchema>

export const AppScreenshotSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        assetDeliveryState: AppMediaAssetStateSchema,
        assetToken: v.string(),
        assetType: v.string(),
        fileName: v.string(),
        fileSize: v.pipe(v.number(), v.integer()),
        imageAsset: ImageAssetSchema,
        sourceFileChecksum: v.string(),
        uploadOperations: v.array(UploadOperationSchema),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appScreenshotSet: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appScreenshotSets') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appScreenshots'),
})

export type AppScreenshot = v.InferOutput<typeof AppScreenshotSchema>

export const AppScreenshotCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ fileName: v.string(), fileSize: v.pipe(v.number(), v.integer()) }),
    relationships: v.object({
      appScreenshotSet: v.object({
        data: v.object({ id: v.string(), type: v.literal('appScreenshotSets') }),
      }),
    }),
    type: v.literal('appScreenshots'),
  }),
})

export type AppScreenshotCreateRequest = v.InferOutput<typeof AppScreenshotCreateRequestSchema>

export const AppScreenshotResponseSchema = v.object({
  data: AppScreenshotSchema,
  links: DocumentLinksSchema,
})

export type AppScreenshotResponse = v.InferOutput<typeof AppScreenshotResponseSchema>

export const ScreenshotDisplayTypeSchema = v.picklist([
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
])

export type ScreenshotDisplayType = v.InferOutput<typeof ScreenshotDisplayTypeSchema>

export const AppScreenshotSetSchema = v.object({
  attributes: v.optional(
    v.partial(v.object({ screenshotDisplayType: ScreenshotDisplayTypeSchema })),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appScreenshots: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appScreenshots') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        appStoreVersionLocalization: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersionLocalizations') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appScreenshotSets'),
})

export type AppScreenshotSet = v.InferOutput<typeof AppScreenshotSetSchema>

export const AppScreenshotSetAppScreenshotsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('appScreenshots') })),
})

export type AppScreenshotSetAppScreenshotsLinkagesRequest = v.InferOutput<
  typeof AppScreenshotSetAppScreenshotsLinkagesRequestSchema
>

export const AppScreenshotSetAppScreenshotsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('appScreenshots') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppScreenshotSetAppScreenshotsLinkagesResponse = v.InferOutput<
  typeof AppScreenshotSetAppScreenshotsLinkagesResponseSchema
>

export const AppScreenshotSetCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ screenshotDisplayType: ScreenshotDisplayTypeSchema }),
    relationships: v.object({
      appStoreVersionLocalization: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersionLocalizations') }),
      }),
    }),
    type: v.literal('appScreenshotSets'),
  }),
})

export type AppScreenshotSetCreateRequest = v.InferOutput<
  typeof AppScreenshotSetCreateRequestSchema
>

export const AppScreenshotSetResponseSchema = v.object({
  data: AppScreenshotSetSchema,
  included: v.optional(v.array(AppScreenshotSchema)),
  links: DocumentLinksSchema,
})

export type AppScreenshotSetResponse = v.InferOutput<typeof AppScreenshotSetResponseSchema>

export const AppScreenshotSetsResponseSchema = v.object({
  data: v.array(AppScreenshotSetSchema),
  included: v.optional(v.array(AppScreenshotSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppScreenshotSetsResponse = v.InferOutput<typeof AppScreenshotSetsResponseSchema>

export const AppScreenshotUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(v.object({ sourceFileChecksum: v.string(), uploaded: v.boolean() })),
    ),
    id: v.string(),
    type: v.literal('appScreenshots'),
  }),
})

export type AppScreenshotUpdateRequest = v.InferOutput<typeof AppScreenshotUpdateRequestSchema>

export const AppScreenshotsResponseSchema = v.object({
  data: v.array(AppScreenshotSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppScreenshotsResponse = v.InferOutput<typeof AppScreenshotsResponseSchema>

export const AppStoreReviewAttachmentSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        assetDeliveryState: AppMediaAssetStateSchema,
        fileName: v.string(),
        fileSize: v.pipe(v.number(), v.integer()),
        sourceFileChecksum: v.string(),
        uploadOperations: v.array(UploadOperationSchema),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appStoreReviewDetail: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreReviewDetails') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appStoreReviewAttachments'),
})

export type AppStoreReviewAttachment = v.InferOutput<typeof AppStoreReviewAttachmentSchema>

export const AppStoreReviewAttachmentCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ fileName: v.string(), fileSize: v.pipe(v.number(), v.integer()) }),
    relationships: v.object({
      appStoreReviewDetail: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreReviewDetails') }),
      }),
    }),
    type: v.literal('appStoreReviewAttachments'),
  }),
})

export type AppStoreReviewAttachmentCreateRequest = v.InferOutput<
  typeof AppStoreReviewAttachmentCreateRequestSchema
>

export const AppStoreReviewAttachmentResponseSchema = v.object({
  data: AppStoreReviewAttachmentSchema,
  links: DocumentLinksSchema,
})

export type AppStoreReviewAttachmentResponse = v.InferOutput<
  typeof AppStoreReviewAttachmentResponseSchema
>

export const AppStoreReviewAttachmentUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(v.object({ sourceFileChecksum: v.string(), uploaded: v.boolean() })),
    ),
    id: v.string(),
    type: v.literal('appStoreReviewAttachments'),
  }),
})

export type AppStoreReviewAttachmentUpdateRequest = v.InferOutput<
  typeof AppStoreReviewAttachmentUpdateRequestSchema
>

export const AppStoreReviewAttachmentsResponseSchema = v.object({
  data: v.array(AppStoreReviewAttachmentSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppStoreReviewAttachmentsResponse = v.InferOutput<
  typeof AppStoreReviewAttachmentsResponseSchema
>

export const AppStoreReviewDetailSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        contactEmail: v.string(),
        contactFirstName: v.string(),
        contactLastName: v.string(),
        contactPhone: v.string(),
        demoAccountName: v.string(),
        demoAccountPassword: v.string(),
        demoAccountRequired: v.boolean(),
        notes: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appStoreReviewAttachments: v.partial(
          v.object({
            data: v.array(
              v.object({ id: v.string(), type: v.literal('appStoreReviewAttachments') }),
            ),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        appStoreVersion: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appStoreReviewDetails'),
})

export type AppStoreReviewDetail = v.InferOutput<typeof AppStoreReviewDetailSchema>

export const AppStoreReviewDetailCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          contactEmail: v.string(),
          contactFirstName: v.string(),
          contactLastName: v.string(),
          contactPhone: v.string(),
          demoAccountName: v.string(),
          demoAccountPassword: v.string(),
          demoAccountRequired: v.boolean(),
          notes: v.string(),
        }),
      ),
    ),
    relationships: v.object({
      appStoreVersion: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
      }),
    }),
    type: v.literal('appStoreReviewDetails'),
  }),
})

export type AppStoreReviewDetailCreateRequest = v.InferOutput<
  typeof AppStoreReviewDetailCreateRequestSchema
>

export const AppStoreReviewDetailResponseSchema = v.object({
  data: AppStoreReviewDetailSchema,
  included: v.optional(v.array(AppStoreReviewAttachmentSchema)),
  links: DocumentLinksSchema,
})

export type AppStoreReviewDetailResponse = v.InferOutput<typeof AppStoreReviewDetailResponseSchema>

export const AppStoreReviewDetailUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          contactEmail: v.string(),
          contactFirstName: v.string(),
          contactLastName: v.string(),
          contactPhone: v.string(),
          demoAccountName: v.string(),
          demoAccountPassword: v.string(),
          demoAccountRequired: v.boolean(),
          notes: v.string(),
        }),
      ),
    ),
    id: v.string(),
    type: v.literal('appStoreReviewDetails'),
  }),
})

export type AppStoreReviewDetailUpdateRequest = v.InferOutput<
  typeof AppStoreReviewDetailUpdateRequestSchema
>

export const AppStoreVersionBuildLinkageRequestSchema = v.object({
  data: v.object({ id: v.string(), type: v.literal('builds') }),
})

export type AppStoreVersionBuildLinkageRequest = v.InferOutput<
  typeof AppStoreVersionBuildLinkageRequestSchema
>

export const AppStoreVersionBuildLinkageResponseSchema = v.object({
  data: v.object({ id: v.string(), type: v.literal('builds') }),
  links: DocumentLinksSchema,
})

export type AppStoreVersionBuildLinkageResponse = v.InferOutput<
  typeof AppStoreVersionBuildLinkageResponseSchema
>

export const AppStoreVersionCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      copyright: v.optional(v.string()),
      earliestReleaseDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      platform: PlatformSchema,
      releaseType: v.optional(v.picklist(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED'])),
      usesIdfa: v.optional(v.boolean()),
      versionString: v.string(),
    }),
    relationships: v.object({
      app: v.object({ data: v.object({ id: v.string(), type: v.literal('apps') }) }),
      build: v.optional(
        v.partial(v.object({ data: v.object({ id: v.string(), type: v.literal('builds') }) })),
      ),
    }),
    type: v.literal('appStoreVersions'),
  }),
})

export type AppStoreVersionCreateRequest = v.InferOutput<typeof AppStoreVersionCreateRequestSchema>

export const AppStoreVersionLocalizationSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        description: v.string(),
        keywords: v.string(),
        locale: v.string(),
        marketingUrl: v.pipe(v.string(), v.url()),
        promotionalText: v.string(),
        supportUrl: v.pipe(v.string(), v.url()),
        whatsNew: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appPreviewSets: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appPreviewSets') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        appScreenshotSets: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('appScreenshotSets') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        appStoreVersion: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appStoreVersionLocalizations'),
})

export type AppStoreVersionLocalization = v.InferOutput<typeof AppStoreVersionLocalizationSchema>

export const AppStoreVersionLocalizationCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      description: v.optional(v.string()),
      keywords: v.optional(v.string()),
      locale: v.string(),
      marketingUrl: v.optional(v.pipe(v.string(), v.url())),
      promotionalText: v.optional(v.string()),
      supportUrl: v.optional(v.pipe(v.string(), v.url())),
      whatsNew: v.optional(v.string()),
    }),
    relationships: v.object({
      appStoreVersion: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
      }),
    }),
    type: v.literal('appStoreVersionLocalizations'),
  }),
})

export type AppStoreVersionLocalizationCreateRequest = v.InferOutput<
  typeof AppStoreVersionLocalizationCreateRequestSchema
>

export const AppStoreVersionLocalizationResponseSchema = v.object({
  data: AppStoreVersionLocalizationSchema,
  included: v.optional(v.array(v.union([AppScreenshotSetSchema, AppPreviewSetSchema]))),
  links: DocumentLinksSchema,
})

export type AppStoreVersionLocalizationResponse = v.InferOutput<
  typeof AppStoreVersionLocalizationResponseSchema
>

export const AppStoreVersionLocalizationUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          description: v.string(),
          keywords: v.string(),
          marketingUrl: v.pipe(v.string(), v.url()),
          promotionalText: v.string(),
          supportUrl: v.pipe(v.string(), v.url()),
          whatsNew: v.string(),
        }),
      ),
    ),
    id: v.string(),
    type: v.literal('appStoreVersionLocalizations'),
  }),
})

export type AppStoreVersionLocalizationUpdateRequest = v.InferOutput<
  typeof AppStoreVersionLocalizationUpdateRequestSchema
>

export const AppStoreVersionLocalizationsResponseSchema = v.object({
  data: v.array(AppStoreVersionLocalizationSchema),
  included: v.optional(v.array(v.union([AppScreenshotSetSchema, AppPreviewSetSchema]))),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppStoreVersionLocalizationsResponse = v.InferOutput<
  typeof AppStoreVersionLocalizationsResponseSchema
>

export const PhasedReleaseStateSchema = v.picklist(['INACTIVE', 'ACTIVE', 'PAUSED', 'COMPLETE'])

export type PhasedReleaseState = v.InferOutput<typeof PhasedReleaseStateSchema>

export const AppStoreVersionPhasedReleaseSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        currentDayNumber: v.pipe(v.number(), v.integer()),
        phasedReleaseState: PhasedReleaseStateSchema,
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        totalPauseDuration: v.pipe(v.number(), v.integer()),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('appStoreVersionPhasedReleases'),
})

export type AppStoreVersionPhasedRelease = v.InferOutput<typeof AppStoreVersionPhasedReleaseSchema>

export const AppStoreVersionPhasedReleaseCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(v.partial(v.object({ phasedReleaseState: PhasedReleaseStateSchema }))),
    relationships: v.object({
      appStoreVersion: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
      }),
    }),
    type: v.literal('appStoreVersionPhasedReleases'),
  }),
})

export type AppStoreVersionPhasedReleaseCreateRequest = v.InferOutput<
  typeof AppStoreVersionPhasedReleaseCreateRequestSchema
>

export const AppStoreVersionPhasedReleaseResponseSchema = v.object({
  data: AppStoreVersionPhasedReleaseSchema,
  links: DocumentLinksSchema,
})

export type AppStoreVersionPhasedReleaseResponse = v.InferOutput<
  typeof AppStoreVersionPhasedReleaseResponseSchema
>

export const AppStoreVersionPhasedReleaseUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(v.partial(v.object({ phasedReleaseState: PhasedReleaseStateSchema }))),
    id: v.string(),
    type: v.literal('appStoreVersionPhasedReleases'),
  }),
})

export type AppStoreVersionPhasedReleaseUpdateRequest = v.InferOutput<
  typeof AppStoreVersionPhasedReleaseUpdateRequestSchema
>

export const RoutingAppCoverageSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        assetDeliveryState: AppMediaAssetStateSchema,
        fileName: v.string(),
        fileSize: v.pipe(v.number(), v.integer()),
        sourceFileChecksum: v.string(),
        uploadOperations: v.array(UploadOperationSchema),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appStoreVersion: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('routingAppCoverages'),
})

export type RoutingAppCoverage = v.InferOutput<typeof RoutingAppCoverageSchema>

export const AppStoreVersionSubmissionSchema = v.object({
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appStoreVersion: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('appStoreVersionSubmissions'),
})

export type AppStoreVersionSubmission = v.InferOutput<typeof AppStoreVersionSubmissionSchema>

export const IdfaDeclarationSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        attributesActionWithPreviousAd: v.boolean(),
        attributesAppInstallationToPreviousAd: v.boolean(),
        honorsLimitedAdTracking: v.boolean(),
        servesAds: v.boolean(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        appStoreVersion: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('idfaDeclarations'),
})

export type IdfaDeclaration = v.InferOutput<typeof IdfaDeclarationSchema>

export const AppStoreVersionResponseSchema = v.object({
  data: AppStoreVersionSchema,
  included: v.optional(
    v.array(
      v.union([
        AgeRatingDeclarationSchema,
        AppStoreVersionLocalizationSchema,
        BuildSchema,
        AppStoreVersionPhasedReleaseSchema,
        RoutingAppCoverageSchema,
        AppStoreReviewDetailSchema,
        AppStoreVersionSubmissionSchema,
        IdfaDeclarationSchema,
      ]),
    ),
  ),
  links: DocumentLinksSchema,
})

export type AppStoreVersionResponse = v.InferOutput<typeof AppStoreVersionResponseSchema>

export const AppStoreVersionSubmissionCreateRequestSchema = v.object({
  data: v.object({
    relationships: v.object({
      appStoreVersion: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
      }),
    }),
    type: v.literal('appStoreVersionSubmissions'),
  }),
})

export type AppStoreVersionSubmissionCreateRequest = v.InferOutput<
  typeof AppStoreVersionSubmissionCreateRequestSchema
>

export const AppStoreVersionSubmissionResponseSchema = v.object({
  data: AppStoreVersionSubmissionSchema,
  links: DocumentLinksSchema,
})

export type AppStoreVersionSubmissionResponse = v.InferOutput<
  typeof AppStoreVersionSubmissionResponseSchema
>

export const AppStoreVersionUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          copyright: v.string(),
          downloadable: v.boolean(),
          earliestReleaseDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          releaseType: v.picklist(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED']),
          usesIdfa: v.boolean(),
          versionString: v.string(),
        }),
      ),
    ),
    id: v.string(),
    relationships: v.optional(
      v.partial(
        v.object({
          build: v.partial(
            v.object({ data: v.object({ id: v.string(), type: v.literal('builds') }) }),
          ),
        }),
      ),
    ),
    type: v.literal('appStoreVersions'),
  }),
})

export type AppStoreVersionUpdateRequest = v.InferOutput<typeof AppStoreVersionUpdateRequestSchema>

export const AppStoreVersionsResponseSchema = v.object({
  data: v.array(AppStoreVersionSchema),
  included: v.optional(
    v.array(
      v.union([
        AgeRatingDeclarationSchema,
        AppStoreVersionLocalizationSchema,
        BuildSchema,
        AppStoreVersionPhasedReleaseSchema,
        RoutingAppCoverageSchema,
        AppStoreReviewDetailSchema,
        AppStoreVersionSubmissionSchema,
        IdfaDeclarationSchema,
      ]),
    ),
  ),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppStoreVersionsResponse = v.InferOutput<typeof AppStoreVersionsResponseSchema>

export const AppUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          availableInNewTerritories: v.boolean(),
          bundleId: v.string(),
          contentRightsDeclaration: v.picklist([
            'DOES_NOT_USE_THIRD_PARTY_CONTENT',
            'USES_THIRD_PARTY_CONTENT',
          ]),
          primaryLocale: v.string(),
        }),
      ),
    ),
    id: v.string(),
    relationships: v.optional(
      v.partial(
        v.object({
          availableTerritories: v.partial(
            v.object({
              data: v.array(v.object({ id: v.string(), type: v.literal('territories') })),
            }),
          ),
          prices: v.partial(
            v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('appPrices') })) }),
          ),
        }),
      ),
    ),
    type: v.literal('apps'),
  }),
})

export type AppUpdateRequest = v.InferOutput<typeof AppUpdateRequestSchema>

export const AppsResponseSchema = v.object({
  data: v.array(AppSchema),
  included: v.optional(
    v.array(
      v.union([
        BetaGroupSchema,
        AppStoreVersionSchema,
        PrereleaseVersionSchema,
        BetaAppLocalizationSchema,
        BuildSchema,
        BetaLicenseAgreementSchema,
        BetaAppReviewDetailSchema,
        AppInfoSchema,
        EndUserLicenseAgreementSchema,
        AppPreOrderSchema,
        AppPriceSchema,
        TerritorySchema,
        InAppPurchaseSchema,
        GameCenterEnabledVersionSchema,
        PerfPowerMetricSchema,
      ]),
    ),
  ),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type AppsResponse = v.InferOutput<typeof AppsResponseSchema>

export const BetaAppLocalizationCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      description: v.optional(v.string()),
      feedbackEmail: v.optional(v.string()),
      locale: v.string(),
      marketingUrl: v.optional(v.string()),
      privacyPolicyUrl: v.optional(v.string()),
      tvOsPrivacyPolicy: v.optional(v.string()),
    }),
    relationships: v.object({
      app: v.object({ data: v.object({ id: v.string(), type: v.literal('apps') }) }),
    }),
    type: v.literal('betaAppLocalizations'),
  }),
})

export type BetaAppLocalizationCreateRequest = v.InferOutput<
  typeof BetaAppLocalizationCreateRequestSchema
>

export const BetaAppLocalizationResponseSchema = v.object({
  data: BetaAppLocalizationSchema,
  included: v.optional(v.array(AppSchema)),
  links: DocumentLinksSchema,
})

export type BetaAppLocalizationResponse = v.InferOutput<typeof BetaAppLocalizationResponseSchema>

export const BetaAppLocalizationUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          description: v.string(),
          feedbackEmail: v.string(),
          marketingUrl: v.string(),
          privacyPolicyUrl: v.string(),
          tvOsPrivacyPolicy: v.string(),
        }),
      ),
    ),
    id: v.string(),
    type: v.literal('betaAppLocalizations'),
  }),
})

export type BetaAppLocalizationUpdateRequest = v.InferOutput<
  typeof BetaAppLocalizationUpdateRequestSchema
>

export const BetaAppLocalizationsResponseSchema = v.object({
  data: v.array(BetaAppLocalizationSchema),
  included: v.optional(v.array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaAppLocalizationsResponse = v.InferOutput<typeof BetaAppLocalizationsResponseSchema>

export const BetaAppReviewDetailResponseSchema = v.object({
  data: BetaAppReviewDetailSchema,
  included: v.optional(v.array(AppSchema)),
  links: DocumentLinksSchema,
})

export type BetaAppReviewDetailResponse = v.InferOutput<typeof BetaAppReviewDetailResponseSchema>

export const BetaAppReviewDetailUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          contactEmail: v.string(),
          contactFirstName: v.string(),
          contactLastName: v.string(),
          contactPhone: v.string(),
          demoAccountName: v.string(),
          demoAccountPassword: v.string(),
          demoAccountRequired: v.boolean(),
          notes: v.string(),
        }),
      ),
    ),
    id: v.string(),
    type: v.literal('betaAppReviewDetails'),
  }),
})

export type BetaAppReviewDetailUpdateRequest = v.InferOutput<
  typeof BetaAppReviewDetailUpdateRequestSchema
>

export const BetaAppReviewDetailsResponseSchema = v.object({
  data: v.array(BetaAppReviewDetailSchema),
  included: v.optional(v.array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaAppReviewDetailsResponse = v.InferOutput<typeof BetaAppReviewDetailsResponseSchema>

export const BetaReviewStateSchema = v.picklist([
  'WAITING_FOR_REVIEW',
  'IN_REVIEW',
  'REJECTED',
  'APPROVED',
])

export type BetaReviewState = v.InferOutput<typeof BetaReviewStateSchema>

export const BetaAppReviewSubmissionSchema = v.object({
  attributes: v.optional(v.partial(v.object({ betaReviewState: BetaReviewStateSchema }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        build: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('builds') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('betaAppReviewSubmissions'),
})

export type BetaAppReviewSubmission = v.InferOutput<typeof BetaAppReviewSubmissionSchema>

export const BetaAppReviewSubmissionCreateRequestSchema = v.object({
  data: v.object({
    relationships: v.object({
      build: v.object({ data: v.object({ id: v.string(), type: v.literal('builds') }) }),
    }),
    type: v.literal('betaAppReviewSubmissions'),
  }),
})

export type BetaAppReviewSubmissionCreateRequest = v.InferOutput<
  typeof BetaAppReviewSubmissionCreateRequestSchema
>

export const BetaAppReviewSubmissionResponseSchema = v.object({
  data: BetaAppReviewSubmissionSchema,
  included: v.optional(v.array(BuildSchema)),
  links: DocumentLinksSchema,
})

export type BetaAppReviewSubmissionResponse = v.InferOutput<
  typeof BetaAppReviewSubmissionResponseSchema
>

export const BetaAppReviewSubmissionsResponseSchema = v.object({
  data: v.array(BetaAppReviewSubmissionSchema),
  included: v.optional(v.array(BuildSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaAppReviewSubmissionsResponse = v.InferOutput<
  typeof BetaAppReviewSubmissionsResponseSchema
>

export const BetaBuildLocalizationSchema = v.object({
  attributes: v.optional(v.partial(v.object({ locale: v.string(), whatsNew: v.string() }))),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        build: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('builds') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('betaBuildLocalizations'),
})

export type BetaBuildLocalization = v.InferOutput<typeof BetaBuildLocalizationSchema>

export const BetaBuildLocalizationCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ locale: v.string(), whatsNew: v.optional(v.string()) }),
    relationships: v.object({
      build: v.object({ data: v.object({ id: v.string(), type: v.literal('builds') }) }),
    }),
    type: v.literal('betaBuildLocalizations'),
  }),
})

export type BetaBuildLocalizationCreateRequest = v.InferOutput<
  typeof BetaBuildLocalizationCreateRequestSchema
>

export const BetaBuildLocalizationResponseSchema = v.object({
  data: BetaBuildLocalizationSchema,
  included: v.optional(v.array(BuildSchema)),
  links: DocumentLinksSchema,
})

export type BetaBuildLocalizationResponse = v.InferOutput<
  typeof BetaBuildLocalizationResponseSchema
>

export const BetaBuildLocalizationUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(v.partial(v.object({ whatsNew: v.string() }))),
    id: v.string(),
    type: v.literal('betaBuildLocalizations'),
  }),
})

export type BetaBuildLocalizationUpdateRequest = v.InferOutput<
  typeof BetaBuildLocalizationUpdateRequestSchema
>

export const BetaBuildLocalizationsResponseSchema = v.object({
  data: v.array(BetaBuildLocalizationSchema),
  included: v.optional(v.array(BuildSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaBuildLocalizationsResponse = v.InferOutput<
  typeof BetaBuildLocalizationsResponseSchema
>

export const BetaGroupBetaTestersLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
})

export type BetaGroupBetaTestersLinkagesRequest = v.InferOutput<
  typeof BetaGroupBetaTestersLinkagesRequestSchema
>

export const BetaGroupBetaTestersLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaGroupBetaTestersLinkagesResponse = v.InferOutput<
  typeof BetaGroupBetaTestersLinkagesResponseSchema
>

export const BetaGroupBuildsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
})

export type BetaGroupBuildsLinkagesRequest = v.InferOutput<
  typeof BetaGroupBuildsLinkagesRequestSchema
>

export const BetaGroupBuildsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaGroupBuildsLinkagesResponse = v.InferOutput<
  typeof BetaGroupBuildsLinkagesResponseSchema
>

export const BetaGroupCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      feedbackEnabled: v.optional(v.boolean()),
      name: v.string(),
      publicLinkEnabled: v.optional(v.boolean()),
      publicLinkLimit: v.optional(v.pipe(v.number(), v.integer())),
      publicLinkLimitEnabled: v.optional(v.boolean()),
    }),
    relationships: v.object({
      app: v.object({ data: v.object({ id: v.string(), type: v.literal('apps') }) }),
      betaTesters: v.optional(
        v.partial(
          v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })) }),
        ),
      ),
      builds: v.optional(
        v.partial(
          v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('builds') })) }),
        ),
      ),
    }),
    type: v.literal('betaGroups'),
  }),
})

export type BetaGroupCreateRequest = v.InferOutput<typeof BetaGroupCreateRequestSchema>

export const BetaInviteTypeSchema = v.picklist(['EMAIL', 'PUBLIC_LINK'])

export type BetaInviteType = v.InferOutput<typeof BetaInviteTypeSchema>

export const BetaTesterSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.email()),
        firstName: v.string(),
        inviteType: BetaInviteTypeSchema,
        lastName: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        apps: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        betaGroups: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        builds: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('betaTesters'),
})

export type BetaTester = v.InferOutput<typeof BetaTesterSchema>

export const BetaGroupResponseSchema = v.object({
  data: BetaGroupSchema,
  included: v.optional(v.array(v.union([AppSchema, BuildSchema, BetaTesterSchema]))),
  links: DocumentLinksSchema,
})

export type BetaGroupResponse = v.InferOutput<typeof BetaGroupResponseSchema>

export const BetaGroupUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          feedbackEnabled: v.boolean(),
          name: v.string(),
          publicLinkEnabled: v.boolean(),
          publicLinkLimit: v.pipe(v.number(), v.integer()),
          publicLinkLimitEnabled: v.boolean(),
        }),
      ),
    ),
    id: v.string(),
    type: v.literal('betaGroups'),
  }),
})

export type BetaGroupUpdateRequest = v.InferOutput<typeof BetaGroupUpdateRequestSchema>

export const BetaGroupsResponseSchema = v.object({
  data: v.array(BetaGroupSchema),
  included: v.optional(v.array(v.union([AppSchema, BuildSchema, BetaTesterSchema]))),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaGroupsResponse = v.InferOutput<typeof BetaGroupsResponseSchema>

export const BetaLicenseAgreementResponseSchema = v.object({
  data: BetaLicenseAgreementSchema,
  included: v.optional(v.array(AppSchema)),
  links: DocumentLinksSchema,
})

export type BetaLicenseAgreementResponse = v.InferOutput<typeof BetaLicenseAgreementResponseSchema>

export const BetaLicenseAgreementUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(v.partial(v.object({ agreementText: v.string() }))),
    id: v.string(),
    type: v.literal('betaLicenseAgreements'),
  }),
})

export type BetaLicenseAgreementUpdateRequest = v.InferOutput<
  typeof BetaLicenseAgreementUpdateRequestSchema
>

export const BetaLicenseAgreementsResponseSchema = v.object({
  data: v.array(BetaLicenseAgreementSchema),
  included: v.optional(v.array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaLicenseAgreementsResponse = v.InferOutput<
  typeof BetaLicenseAgreementsResponseSchema
>

export const BetaTesterAppsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
})

export type BetaTesterAppsLinkagesRequest = v.InferOutput<
  typeof BetaTesterAppsLinkagesRequestSchema
>

export const BetaTesterAppsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaTesterAppsLinkagesResponse = v.InferOutput<
  typeof BetaTesterAppsLinkagesResponseSchema
>

export const BetaTesterBetaGroupsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
})

export type BetaTesterBetaGroupsLinkagesRequest = v.InferOutput<
  typeof BetaTesterBetaGroupsLinkagesRequestSchema
>

export const BetaTesterBetaGroupsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaTesterBetaGroupsLinkagesResponse = v.InferOutput<
  typeof BetaTesterBetaGroupsLinkagesResponseSchema
>

export const BetaTesterBuildsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
})

export type BetaTesterBuildsLinkagesRequest = v.InferOutput<
  typeof BetaTesterBuildsLinkagesRequestSchema
>

export const BetaTesterBuildsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaTesterBuildsLinkagesResponse = v.InferOutput<
  typeof BetaTesterBuildsLinkagesResponseSchema
>

export const BetaTesterCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      email: v.pipe(v.string(), v.email()),
      firstName: v.optional(v.string()),
      lastName: v.optional(v.string()),
    }),
    relationships: v.optional(
      v.partial(
        v.object({
          betaGroups: v.partial(
            v.object({
              data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
            }),
          ),
          builds: v.partial(
            v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('builds') })) }),
          ),
        }),
      ),
    ),
    type: v.literal('betaTesters'),
  }),
})

export type BetaTesterCreateRequest = v.InferOutput<typeof BetaTesterCreateRequestSchema>

export const BetaTesterInvitationSchema = v.object({
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('betaTesterInvitations'),
})

export type BetaTesterInvitation = v.InferOutput<typeof BetaTesterInvitationSchema>

export const BetaTesterInvitationCreateRequestSchema = v.object({
  data: v.object({
    relationships: v.object({
      app: v.object({ data: v.object({ id: v.string(), type: v.literal('apps') }) }),
      betaTester: v.object({ data: v.object({ id: v.string(), type: v.literal('betaTesters') }) }),
    }),
    type: v.literal('betaTesterInvitations'),
  }),
})

export type BetaTesterInvitationCreateRequest = v.InferOutput<
  typeof BetaTesterInvitationCreateRequestSchema
>

export const BetaTesterInvitationResponseSchema = v.object({
  data: BetaTesterInvitationSchema,
  links: DocumentLinksSchema,
})

export type BetaTesterInvitationResponse = v.InferOutput<typeof BetaTesterInvitationResponseSchema>

export const BetaTesterResponseSchema = v.object({
  data: BetaTesterSchema,
  included: v.optional(v.array(v.union([AppSchema, BetaGroupSchema, BuildSchema]))),
  links: DocumentLinksSchema,
})

export type BetaTesterResponse = v.InferOutput<typeof BetaTesterResponseSchema>

export const BetaTestersResponseSchema = v.object({
  data: v.array(BetaTesterSchema),
  included: v.optional(v.array(v.union([AppSchema, BetaGroupSchema, BuildSchema]))),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BetaTestersResponse = v.InferOutput<typeof BetaTestersResponseSchema>

export const BuildAppEncryptionDeclarationLinkageRequestSchema = v.object({
  data: v.object({ id: v.string(), type: v.literal('appEncryptionDeclarations') }),
})

export type BuildAppEncryptionDeclarationLinkageRequest = v.InferOutput<
  typeof BuildAppEncryptionDeclarationLinkageRequestSchema
>

export const BuildAppEncryptionDeclarationLinkageResponseSchema = v.object({
  data: v.object({ id: v.string(), type: v.literal('appEncryptionDeclarations') }),
  links: DocumentLinksSchema,
})

export type BuildAppEncryptionDeclarationLinkageResponse = v.InferOutput<
  typeof BuildAppEncryptionDeclarationLinkageResponseSchema
>

export const ExternalBetaStateSchema = v.picklist([
  'PROCESSING',
  'PROCESSING_EXCEPTION',
  'MISSING_EXPORT_COMPLIANCE',
  'READY_FOR_BETA_TESTING',
  'IN_BETA_TESTING',
  'EXPIRED',
  'READY_FOR_BETA_SUBMISSION',
  'IN_EXPORT_COMPLIANCE_REVIEW',
  'WAITING_FOR_BETA_REVIEW',
  'IN_BETA_REVIEW',
  'BETA_REJECTED',
  'BETA_APPROVED',
])

export type ExternalBetaState = v.InferOutput<typeof ExternalBetaStateSchema>

export const InternalBetaStateSchema = v.picklist([
  'PROCESSING',
  'PROCESSING_EXCEPTION',
  'MISSING_EXPORT_COMPLIANCE',
  'READY_FOR_BETA_TESTING',
  'IN_BETA_TESTING',
  'EXPIRED',
  'IN_EXPORT_COMPLIANCE_REVIEW',
])

export type InternalBetaState = v.InferOutput<typeof InternalBetaStateSchema>

export const BuildBetaDetailSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        autoNotifyEnabled: v.boolean(),
        externalBuildState: ExternalBetaStateSchema,
        internalBuildState: InternalBetaStateSchema,
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        build: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('builds') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
      }),
    ),
  ),
  type: v.literal('buildBetaDetails'),
})

export type BuildBetaDetail = v.InferOutput<typeof BuildBetaDetailSchema>

export const BuildBetaDetailResponseSchema = v.object({
  data: BuildBetaDetailSchema,
  included: v.optional(v.array(BuildSchema)),
  links: DocumentLinksSchema,
})

export type BuildBetaDetailResponse = v.InferOutput<typeof BuildBetaDetailResponseSchema>

export const BuildBetaDetailUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(v.partial(v.object({ autoNotifyEnabled: v.boolean() }))),
    id: v.string(),
    type: v.literal('buildBetaDetails'),
  }),
})

export type BuildBetaDetailUpdateRequest = v.InferOutput<typeof BuildBetaDetailUpdateRequestSchema>

export const BuildBetaDetailsResponseSchema = v.object({
  data: v.array(BuildBetaDetailSchema),
  included: v.optional(v.array(BuildSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BuildBetaDetailsResponse = v.InferOutput<typeof BuildBetaDetailsResponseSchema>

export const BuildBetaGroupsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
})

export type BuildBetaGroupsLinkagesRequest = v.InferOutput<
  typeof BuildBetaGroupsLinkagesRequestSchema
>

export const BuildBetaNotificationSchema = v.object({
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('buildBetaNotifications'),
})

export type BuildBetaNotification = v.InferOutput<typeof BuildBetaNotificationSchema>

export const BuildBetaNotificationCreateRequestSchema = v.object({
  data: v.object({
    relationships: v.object({
      build: v.object({ data: v.object({ id: v.string(), type: v.literal('builds') }) }),
    }),
    type: v.literal('buildBetaNotifications'),
  }),
})

export type BuildBetaNotificationCreateRequest = v.InferOutput<
  typeof BuildBetaNotificationCreateRequestSchema
>

export const BuildBetaNotificationResponseSchema = v.object({
  data: BuildBetaNotificationSchema,
  links: DocumentLinksSchema,
})

export type BuildBetaNotificationResponse = v.InferOutput<
  typeof BuildBetaNotificationResponseSchema
>

export const IconAssetTypeSchema = v.picklist([
  'APP_STORE',
  'MESSAGES_APP_STORE',
  'WATCH_APP_STORE',
  'TV_OS_HOME_SCREEN',
  'TV_OS_TOP_SHELF',
])

export type IconAssetType = v.InferOutput<typeof IconAssetTypeSchema>

export const BuildIconSchema = v.object({
  attributes: v.optional(
    v.partial(v.object({ iconAsset: ImageAssetSchema, iconType: IconAssetTypeSchema })),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('buildIcons'),
})

export type BuildIcon = v.InferOutput<typeof BuildIconSchema>

export const BuildIconsResponseSchema = v.object({
  data: v.array(BuildIconSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BuildIconsResponse = v.InferOutput<typeof BuildIconsResponseSchema>

export const BuildIndividualTestersLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
})

export type BuildIndividualTestersLinkagesRequest = v.InferOutput<
  typeof BuildIndividualTestersLinkagesRequestSchema
>

export const BuildIndividualTestersLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BuildIndividualTestersLinkagesResponse = v.InferOutput<
  typeof BuildIndividualTestersLinkagesResponseSchema
>

export const DiagnosticSignatureSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        diagnosticType: v.literal('DISK_WRITES'),
        signature: v.string(),
        weight: v.number(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('diagnosticSignatures'),
})

export type DiagnosticSignature = v.InferOutput<typeof DiagnosticSignatureSchema>

export const BuildResponseSchema = v.object({
  data: BuildSchema,
  included: v.optional(
    v.array(
      v.union([
        PrereleaseVersionSchema,
        BetaTesterSchema,
        BetaBuildLocalizationSchema,
        AppEncryptionDeclarationSchema,
        BetaAppReviewSubmissionSchema,
        AppSchema,
        BuildBetaDetailSchema,
        AppStoreVersionSchema,
        BuildIconSchema,
        PerfPowerMetricSchema,
        DiagnosticSignatureSchema,
      ]),
    ),
  ),
  links: DocumentLinksSchema,
})

export type BuildResponse = v.InferOutput<typeof BuildResponseSchema>

export const BuildUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(v.object({ expired: v.boolean(), usesNonExemptEncryption: v.boolean() })),
    ),
    id: v.string(),
    relationships: v.optional(
      v.partial(
        v.object({
          appEncryptionDeclaration: v.partial(
            v.object({
              data: v.object({ id: v.string(), type: v.literal('appEncryptionDeclarations') }),
            }),
          ),
        }),
      ),
    ),
    type: v.literal('builds'),
  }),
})

export type BuildUpdateRequest = v.InferOutput<typeof BuildUpdateRequestSchema>

export const BuildsResponseSchema = v.object({
  data: v.array(BuildSchema),
  included: v.optional(
    v.array(
      v.union([
        PrereleaseVersionSchema,
        BetaTesterSchema,
        BetaBuildLocalizationSchema,
        AppEncryptionDeclarationSchema,
        BetaAppReviewSubmissionSchema,
        AppSchema,
        BuildBetaDetailSchema,
        AppStoreVersionSchema,
        BuildIconSchema,
        PerfPowerMetricSchema,
        DiagnosticSignatureSchema,
      ]),
    ),
  ),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BuildsResponse = v.InferOutput<typeof BuildsResponseSchema>

export const BundleIdPlatformSchema = v.picklist(['IOS', 'MAC_OS'])

export type BundleIdPlatform = v.InferOutput<typeof BundleIdPlatformSchema>

export const BundleIdSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        identifier: v.string(),
        name: v.string(),
        platform: BundleIdPlatformSchema,
        seedId: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        app: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('apps') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        bundleIdCapabilities: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('bundleIdCapabilities') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        profiles: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('profiles') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('bundleIds'),
})

export type BundleId = v.InferOutput<typeof BundleIdSchema>

export const CapabilityTypeSchema = v.picklist([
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
])

export type CapabilityType = v.InferOutput<typeof CapabilityTypeSchema>

export const CapabilityOptionSchema = v.partial(
  v.object({
    description: v.string(),
    enabled: v.boolean(),
    enabledByDefault: v.boolean(),
    key: v.picklist([
      'XCODE_5',
      'XCODE_6',
      'COMPLETE_PROTECTION',
      'PROTECTED_UNLESS_OPEN',
      'PROTECTED_UNTIL_FIRST_USER_AUTH',
      'PRIMARY_APP_CONSENT',
    ]),
    name: v.string(),
    supportsWildcard: v.boolean(),
  }),
)

export type CapabilityOption = v.InferOutput<typeof CapabilityOptionSchema>

export const CapabilitySettingSchema = v.partial(
  v.object({
    allowedInstances: v.picklist(['ENTRY', 'SINGLE', 'MULTIPLE']),
    description: v.string(),
    enabledByDefault: v.boolean(),
    key: v.picklist([
      'ICLOUD_VERSION',
      'DATA_PROTECTION_PERMISSION_LEVEL',
      'APPLE_ID_AUTH_APP_CONSENT',
    ]),
    minInstances: v.pipe(v.number(), v.integer()),
    name: v.string(),
    options: v.array(CapabilityOptionSchema),
    visible: v.boolean(),
  }),
)

export type CapabilitySetting = v.InferOutput<typeof CapabilitySettingSchema>

export const BundleIdCapabilitySchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        capabilityType: CapabilityTypeSchema,
        settings: v.array(CapabilitySettingSchema),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('bundleIdCapabilities'),
})

export type BundleIdCapability = v.InferOutput<typeof BundleIdCapabilitySchema>

export const BundleIdCapabilitiesResponseSchema = v.object({
  data: v.array(BundleIdCapabilitySchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BundleIdCapabilitiesResponse = v.InferOutput<typeof BundleIdCapabilitiesResponseSchema>

export const BundleIdCapabilityCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      capabilityType: CapabilityTypeSchema,
      settings: v.optional(v.array(CapabilitySettingSchema)),
    }),
    relationships: v.object({
      bundleId: v.object({ data: v.object({ id: v.string(), type: v.literal('bundleIds') }) }),
    }),
    type: v.literal('bundleIdCapabilities'),
  }),
})

export type BundleIdCapabilityCreateRequest = v.InferOutput<
  typeof BundleIdCapabilityCreateRequestSchema
>

export const BundleIdCapabilityResponseSchema = v.object({
  data: BundleIdCapabilitySchema,
  links: DocumentLinksSchema,
})

export type BundleIdCapabilityResponse = v.InferOutput<typeof BundleIdCapabilityResponseSchema>

export const BundleIdCapabilityUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          capabilityType: CapabilityTypeSchema,
          settings: v.array(CapabilitySettingSchema),
        }),
      ),
    ),
    id: v.string(),
    type: v.literal('bundleIdCapabilities'),
  }),
})

export type BundleIdCapabilityUpdateRequest = v.InferOutput<
  typeof BundleIdCapabilityUpdateRequestSchema
>

export const BundleIdCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      identifier: v.string(),
      name: v.string(),
      platform: BundleIdPlatformSchema,
      seedId: v.optional(v.string()),
    }),
    type: v.literal('bundleIds'),
  }),
})

export type BundleIdCreateRequest = v.InferOutput<typeof BundleIdCreateRequestSchema>

export const ProfileSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        createdDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        expirationDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        name: v.string(),
        platform: BundleIdPlatformSchema,
        profileContent: v.string(),
        profileState: v.picklist(['ACTIVE', 'INVALID']),
        profileType: v.picklist([
          'IOS_APP_DEVELOPMENT',
          'IOS_APP_STORE',
          'IOS_APP_ADHOC',
          'IOS_APP_INHOUSE',
          'MAC_APP_DEVELOPMENT',
          'MAC_APP_STORE',
          'MAC_APP_DIRECT',
          'TVOS_APP_DEVELOPMENT',
          'TVOS_APP_STORE',
          'TVOS_APP_ADHOC',
          'TVOS_APP_INHOUSE',
          'MAC_CATALYST_APP_DEVELOPMENT',
          'MAC_CATALYST_APP_STORE',
          'MAC_CATALYST_APP_DIRECT',
        ]),
        uuid: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        bundleId: v.partial(
          v.object({
            data: v.object({ id: v.string(), type: v.literal('bundleIds') }),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
          }),
        ),
        certificates: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('certificates') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
        devices: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('devices') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('profiles'),
})

export type Profile = v.InferOutput<typeof ProfileSchema>

export const BundleIdResponseSchema = v.object({
  data: BundleIdSchema,
  included: v.optional(v.array(v.union([ProfileSchema, BundleIdCapabilitySchema, AppSchema]))),
  links: DocumentLinksSchema,
})

export type BundleIdResponse = v.InferOutput<typeof BundleIdResponseSchema>

export const BundleIdUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(v.partial(v.object({ name: v.string() }))),
    id: v.string(),
    type: v.literal('bundleIds'),
  }),
})

export type BundleIdUpdateRequest = v.InferOutput<typeof BundleIdUpdateRequestSchema>

export const BundleIdsResponseSchema = v.object({
  data: v.array(BundleIdSchema),
  included: v.optional(v.array(v.union([ProfileSchema, BundleIdCapabilitySchema, AppSchema]))),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type BundleIdsResponse = v.InferOutput<typeof BundleIdsResponseSchema>

export const CertificateTypeSchema = v.picklist([
  'IOS_DEVELOPMENT',
  'IOS_DISTRIBUTION',
  'MAC_APP_DISTRIBUTION',
  'MAC_INSTALLER_DISTRIBUTION',
  'MAC_APP_DEVELOPMENT',
  'DEVELOPER_ID_KEXT',
  'DEVELOPER_ID_APPLICATION',
  'DEVELOPMENT',
  'DISTRIBUTION',
])

export type CertificateType = v.InferOutput<typeof CertificateTypeSchema>

export const CertificateSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        certificateContent: v.string(),
        certificateType: CertificateTypeSchema,
        displayName: v.string(),
        expirationDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        name: v.string(),
        platform: BundleIdPlatformSchema,
        serialNumber: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('certificates'),
})

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const CertificateCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ certificateType: CertificateTypeSchema, csrContent: v.string() }),
    type: v.literal('certificates'),
  }),
})

export type CertificateCreateRequest = v.InferOutput<typeof CertificateCreateRequestSchema>

export const CertificateResponseSchema = v.object({
  data: CertificateSchema,
  links: DocumentLinksSchema,
})

export type CertificateResponse = v.InferOutput<typeof CertificateResponseSchema>

export const CertificatesResponseSchema = v.object({
  data: v.array(CertificateSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type CertificatesResponse = v.InferOutput<typeof CertificatesResponseSchema>

export const DeviceSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        addedDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        deviceClass: v.picklist(['APPLE_WATCH', 'IPAD', 'IPHONE', 'IPOD', 'APPLE_TV', 'MAC']),
        model: v.string(),
        name: v.string(),
        platform: BundleIdPlatformSchema,
        status: v.picklist(['ENABLED', 'DISABLED']),
        udid: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('devices'),
})

export type Device = v.InferOutput<typeof DeviceSchema>

export const DeviceCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ name: v.string(), platform: BundleIdPlatformSchema, udid: v.string() }),
    type: v.literal('devices'),
  }),
})

export type DeviceCreateRequest = v.InferOutput<typeof DeviceCreateRequestSchema>

export const DeviceResponseSchema = v.object({ data: DeviceSchema, links: DocumentLinksSchema })

export type DeviceResponse = v.InferOutput<typeof DeviceResponseSchema>

export const DeviceUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(v.object({ name: v.string(), status: v.picklist(['ENABLED', 'DISABLED']) })),
    ),
    id: v.string(),
    type: v.literal('devices'),
  }),
})

export type DeviceUpdateRequest = v.InferOutput<typeof DeviceUpdateRequestSchema>

export const DevicesResponseSchema = v.object({
  data: v.array(DeviceSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type DevicesResponse = v.InferOutput<typeof DevicesResponseSchema>

export const DiagnosticLogSchema = v.object({
  id: v.string(),
  links: ResourceLinksSchema,
  type: v.literal('diagnosticLogs'),
})

export type DiagnosticLog = v.InferOutput<typeof DiagnosticLogSchema>

export const DiagnosticLogsResponseSchema = v.object({
  data: v.array(DiagnosticLogSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type DiagnosticLogsResponse = v.InferOutput<typeof DiagnosticLogsResponseSchema>

export const DiagnosticSignaturesResponseSchema = v.object({
  data: v.array(DiagnosticSignatureSchema),
  included: v.optional(v.array(DiagnosticLogSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type DiagnosticSignaturesResponse = v.InferOutput<typeof DiagnosticSignaturesResponseSchema>

export const EndUserLicenseAgreementCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ agreementText: v.string() }),
    relationships: v.object({
      app: v.object({ data: v.object({ id: v.string(), type: v.literal('apps') }) }),
      territories: v.object({
        data: v.array(v.object({ id: v.string(), type: v.literal('territories') })),
      }),
    }),
    type: v.literal('endUserLicenseAgreements'),
  }),
})

export type EndUserLicenseAgreementCreateRequest = v.InferOutput<
  typeof EndUserLicenseAgreementCreateRequestSchema
>

export const EndUserLicenseAgreementResponseSchema = v.object({
  data: EndUserLicenseAgreementSchema,
  included: v.optional(v.array(TerritorySchema)),
  links: DocumentLinksSchema,
})

export type EndUserLicenseAgreementResponse = v.InferOutput<
  typeof EndUserLicenseAgreementResponseSchema
>

export const EndUserLicenseAgreementUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(v.partial(v.object({ agreementText: v.string() }))),
    id: v.string(),
    relationships: v.optional(
      v.partial(
        v.object({
          territories: v.partial(
            v.object({
              data: v.array(v.object({ id: v.string(), type: v.literal('territories') })),
            }),
          ),
        }),
      ),
    ),
    type: v.literal('endUserLicenseAgreements'),
  }),
})

export type EndUserLicenseAgreementUpdateRequest = v.InferOutput<
  typeof EndUserLicenseAgreementUpdateRequestSchema
>

export const ErrorResponseSchema = v.partial(
  v.object({
    errors: v.array(
      v.object({
        code: v.string(),
        detail: v.string(),
        id: v.optional(v.string()),
        source: v.optional(
          v.union([
            v.partial(v.object({ pointer: v.string() })),
            v.partial(v.object({ parameter: v.string() })),
          ]),
        ),
        status: v.string(),
        title: v.string(),
      }),
    ),
  }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') })),
})

export type GameCenterEnabledVersionCompatibleVersionsLinkagesRequest = v.InferOutput<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema
>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type GameCenterEnabledVersionCompatibleVersionsLinkagesResponse = v.InferOutput<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema
>

export const GameCenterEnabledVersionsResponseSchema = v.object({
  data: v.array(GameCenterEnabledVersionSchema),
  included: v.optional(v.array(GameCenterEnabledVersionSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type GameCenterEnabledVersionsResponse = v.InferOutput<
  typeof GameCenterEnabledVersionsResponseSchema
>

export const IdfaDeclarationCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      attributesActionWithPreviousAd: v.boolean(),
      attributesAppInstallationToPreviousAd: v.boolean(),
      honorsLimitedAdTracking: v.boolean(),
      servesAds: v.boolean(),
    }),
    relationships: v.object({
      appStoreVersion: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
      }),
    }),
    type: v.literal('idfaDeclarations'),
  }),
})

export type IdfaDeclarationCreateRequest = v.InferOutput<typeof IdfaDeclarationCreateRequestSchema>

export const IdfaDeclarationResponseSchema = v.object({
  data: IdfaDeclarationSchema,
  links: DocumentLinksSchema,
})

export type IdfaDeclarationResponse = v.InferOutput<typeof IdfaDeclarationResponseSchema>

export const IdfaDeclarationUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          attributesActionWithPreviousAd: v.boolean(),
          attributesAppInstallationToPreviousAd: v.boolean(),
          honorsLimitedAdTracking: v.boolean(),
          servesAds: v.boolean(),
        }),
      ),
    ),
    id: v.string(),
    type: v.literal('idfaDeclarations'),
  }),
})

export type IdfaDeclarationUpdateRequest = v.InferOutput<typeof IdfaDeclarationUpdateRequestSchema>

export const InAppPurchaseResponseSchema = v.object({
  data: InAppPurchaseSchema,
  links: DocumentLinksSchema,
})

export type InAppPurchaseResponse = v.InferOutput<typeof InAppPurchaseResponseSchema>

export const InAppPurchasesResponseSchema = v.object({
  data: v.array(InAppPurchaseSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type InAppPurchasesResponse = v.InferOutput<typeof InAppPurchasesResponseSchema>

export const PerfPowerMetricsResponseSchema = v.object({
  data: v.array(PerfPowerMetricSchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type PerfPowerMetricsResponse = v.InferOutput<typeof PerfPowerMetricsResponseSchema>

export const PreReleaseVersionsResponseSchema = v.object({
  data: v.array(PrereleaseVersionSchema),
  included: v.optional(v.array(v.union([BuildSchema, AppSchema]))),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type PreReleaseVersionsResponse = v.InferOutput<typeof PreReleaseVersionsResponseSchema>

export const PrereleaseVersionResponseSchema = v.object({
  data: PrereleaseVersionSchema,
  included: v.optional(v.array(v.union([BuildSchema, AppSchema]))),
  links: DocumentLinksSchema,
})

export type PrereleaseVersionResponse = v.InferOutput<typeof PrereleaseVersionResponseSchema>

export const ProfileCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      name: v.string(),
      profileType: v.picklist([
        'IOS_APP_DEVELOPMENT',
        'IOS_APP_STORE',
        'IOS_APP_ADHOC',
        'IOS_APP_INHOUSE',
        'MAC_APP_DEVELOPMENT',
        'MAC_APP_STORE',
        'MAC_APP_DIRECT',
        'TVOS_APP_DEVELOPMENT',
        'TVOS_APP_STORE',
        'TVOS_APP_ADHOC',
        'TVOS_APP_INHOUSE',
        'MAC_CATALYST_APP_DEVELOPMENT',
        'MAC_CATALYST_APP_STORE',
        'MAC_CATALYST_APP_DIRECT',
      ]),
    }),
    relationships: v.object({
      bundleId: v.object({ data: v.object({ id: v.string(), type: v.literal('bundleIds') }) }),
      certificates: v.object({
        data: v.array(v.object({ id: v.string(), type: v.literal('certificates') })),
      }),
      devices: v.optional(
        v.partial(
          v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('devices') })) }),
        ),
      ),
    }),
    type: v.literal('profiles'),
  }),
})

export type ProfileCreateRequest = v.InferOutput<typeof ProfileCreateRequestSchema>

export const ProfileResponseSchema = v.object({
  data: ProfileSchema,
  included: v.optional(v.array(v.union([BundleIdSchema, DeviceSchema, CertificateSchema]))),
  links: DocumentLinksSchema,
})

export type ProfileResponse = v.InferOutput<typeof ProfileResponseSchema>

export const ProfilesResponseSchema = v.object({
  data: v.array(ProfileSchema),
  included: v.optional(v.array(v.union([BundleIdSchema, DeviceSchema, CertificateSchema]))),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type ProfilesResponse = v.InferOutput<typeof ProfilesResponseSchema>

export const RoutingAppCoverageCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({ fileName: v.string(), fileSize: v.pipe(v.number(), v.integer()) }),
    relationships: v.object({
      appStoreVersion: v.object({
        data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
      }),
    }),
    type: v.literal('routingAppCoverages'),
  }),
})

export type RoutingAppCoverageCreateRequest = v.InferOutput<
  typeof RoutingAppCoverageCreateRequestSchema
>

export const RoutingAppCoverageResponseSchema = v.object({
  data: RoutingAppCoverageSchema,
  links: DocumentLinksSchema,
})

export type RoutingAppCoverageResponse = v.InferOutput<typeof RoutingAppCoverageResponseSchema>

export const RoutingAppCoverageUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(v.object({ sourceFileChecksum: v.string(), uploaded: v.boolean() })),
    ),
    id: v.string(),
    type: v.literal('routingAppCoverages'),
  }),
})

export type RoutingAppCoverageUpdateRequest = v.InferOutput<
  typeof RoutingAppCoverageUpdateRequestSchema
>

export const TerritoriesResponseSchema = v.object({
  data: v.array(TerritorySchema),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type TerritoriesResponse = v.InferOutput<typeof TerritoriesResponseSchema>

export const TerritoryResponseSchema = v.object({
  data: TerritorySchema,
  links: DocumentLinksSchema,
})

export type TerritoryResponse = v.InferOutput<typeof TerritoryResponseSchema>

export const UserRoleSchema = v.picklist([
  'ADMIN',
  'FINANCE',
  'TECHNICAL',
  'ACCOUNT_HOLDER',
  'READ_ONLY',
  'SALES',
  'MARKETING',
  'APP_MANAGER',
  'DEVELOPER',
  'ACCESS_TO_REPORTS',
  'CUSTOMER_SUPPORT',
  'CREATE_APPS',
  'CLOUD_MANAGED_DEVELOPER_ID',
  'CLOUD_MANAGED_APP_DISTRIBUTION',
])

export type UserRole = v.InferOutput<typeof UserRoleSchema>

export const UserSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        allAppsVisible: v.boolean(),
        firstName: v.string(),
        lastName: v.string(),
        provisioningAllowed: v.boolean(),
        roles: v.array(UserRoleSchema),
        username: v.string(),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        visibleApps: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('users'),
})

export type User = v.InferOutput<typeof UserSchema>

export const UserInvitationSchema = v.object({
  attributes: v.optional(
    v.partial(
      v.object({
        allAppsVisible: v.boolean(),
        email: v.pipe(v.string(), v.email()),
        expirationDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        firstName: v.string(),
        lastName: v.string(),
        provisioningAllowed: v.boolean(),
        roles: v.array(UserRoleSchema),
      }),
    ),
  ),
  id: v.string(),
  links: ResourceLinksSchema,
  relationships: v.optional(
    v.partial(
      v.object({
        visibleApps: v.partial(
          v.object({
            data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
            links: v.partial(v.object({ related: v.string(), self: v.string() })),
            meta: PagingInformationSchema,
          }),
        ),
      }),
    ),
  ),
  type: v.literal('userInvitations'),
})

export type UserInvitation = v.InferOutput<typeof UserInvitationSchema>

export const UserInvitationCreateRequestSchema = v.object({
  data: v.object({
    attributes: v.object({
      allAppsVisible: v.optional(v.boolean()),
      email: v.pipe(v.string(), v.email()),
      firstName: v.string(),
      lastName: v.string(),
      provisioningAllowed: v.optional(v.boolean()),
      roles: v.array(UserRoleSchema),
    }),
    relationships: v.optional(
      v.partial(
        v.object({
          visibleApps: v.partial(
            v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('apps') })) }),
          ),
        }),
      ),
    ),
    type: v.literal('userInvitations'),
  }),
})

export type UserInvitationCreateRequest = v.InferOutput<typeof UserInvitationCreateRequestSchema>

export const UserInvitationResponseSchema = v.object({
  data: UserInvitationSchema,
  included: v.optional(v.array(AppSchema)),
  links: DocumentLinksSchema,
})

export type UserInvitationResponse = v.InferOutput<typeof UserInvitationResponseSchema>

export const UserInvitationsResponseSchema = v.object({
  data: v.array(UserInvitationSchema),
  included: v.optional(v.array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type UserInvitationsResponse = v.InferOutput<typeof UserInvitationsResponseSchema>

export const UserResponseSchema = v.object({
  data: UserSchema,
  included: v.optional(v.array(AppSchema)),
  links: DocumentLinksSchema,
})

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const UserUpdateRequestSchema = v.object({
  data: v.object({
    attributes: v.optional(
      v.partial(
        v.object({
          allAppsVisible: v.boolean(),
          provisioningAllowed: v.boolean(),
          roles: v.array(UserRoleSchema),
        }),
      ),
    ),
    id: v.string(),
    relationships: v.optional(
      v.partial(
        v.object({
          visibleApps: v.partial(
            v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('apps') })) }),
          ),
        }),
      ),
    ),
    type: v.literal('users'),
  }),
})

export type UserUpdateRequest = v.InferOutput<typeof UserUpdateRequestSchema>

export const UserVisibleAppsLinkagesRequestSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
})

export type UserVisibleAppsLinkagesRequest = v.InferOutput<
  typeof UserVisibleAppsLinkagesRequestSchema
>

export const UserVisibleAppsLinkagesResponseSchema = v.object({
  data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type UserVisibleAppsLinkagesResponse = v.InferOutput<
  typeof UserVisibleAppsLinkagesResponseSchema
>

export const UsersResponseSchema = v.object({
  data: v.array(UserSchema),
  included: v.optional(v.array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: v.optional(PagingInformationSchema),
})

export type UsersResponse = v.InferOutput<typeof UsersResponseSchema>

export const ItcBearerTokenSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const patchV1AgeRatingDeclarationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AgeRatingDeclarationUpdateRequestSchema,
  response: AgeRatingDeclarationResponseSchema,
})

export const getV1AppCategoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[platforms]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
      ),
      'exists[parent]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'fields[appCategories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['parent', 'subcategories'])),
      ),
      'limit[subcategories]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: AppCategoriesResponseSchema,
})

export const getV1AppCategoriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appCategories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['parent', 'subcategories'])),
      ),
      'limit[subcategories]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: AppCategoryResponseSchema,
})

export const getV1AppCategoriesIdParentHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appCategories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
      ),
    }),
  ),
  response: AppCategoryResponseSchema,
})

export const getV1AppCategoriesIdSubcategoriesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appCategories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: AppCategoriesResponseSchema,
})

export const getV1AppEncryptionDeclarationsHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[platform]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
      ),
      'filter[app]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'fields[appEncryptionDeclarations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'appEncryptionDeclarationState',
            'availableOnFrenchStore',
            'builds',
            'codeValue',
            'containsProprietaryCryptography',
            'containsThirdPartyCryptography',
            'documentName',
            'documentType',
            'documentUrl',
            'exempt',
            'platform',
            'uploadedDate',
            'usesEncryption',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('app')),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: AppEncryptionDeclarationsResponseSchema,
})

export const getV1AppEncryptionDeclarationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appEncryptionDeclarations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'appEncryptionDeclarationState',
            'availableOnFrenchStore',
            'builds',
            'codeValue',
            'containsProprietaryCryptography',
            'containsThirdPartyCryptography',
            'documentName',
            'documentType',
            'documentUrl',
            'exempt',
            'platform',
            'uploadedDate',
            'usesEncryption',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('app')),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: AppEncryptionDeclarationResponseSchema,
})

export const getV1AppEncryptionDeclarationsIdAppHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: AppResponseSchema,
})

export const postV1AppEncryptionDeclarationsIdRelationshipsBuildsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppEncryptionDeclarationBuildsLinkagesRequestSchema,
})

export const postV1AppInfoLocalizationsHandler = defineHandler({
  json: AppInfoLocalizationCreateRequestSchema,
  response: AppInfoLocalizationResponseSchema,
})

export const getV1AppInfoLocalizationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appInfoLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appInfo',
            'locale',
            'name',
            'privacyPolicyText',
            'privacyPolicyUrl',
            'subtitle',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('appInfo')),
      ),
    }),
  ),
  response: AppInfoLocalizationResponseSchema,
})

export const deleteV1AppInfoLocalizationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const patchV1AppInfoLocalizationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppInfoLocalizationUpdateRequestSchema,
  response: AppInfoLocalizationResponseSchema,
})

export const getV1AppInfosIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appInfos]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'ageRatingDeclaration',
            'app',
            'appInfoLocalizations',
            'appStoreAgeRating',
            'appStoreState',
            'brazilAgeRating',
            'kidsAgeBand',
            'primaryCategory',
            'primarySubcategoryOne',
            'primarySubcategoryTwo',
            'secondaryCategory',
            'secondarySubcategoryOne',
            'secondarySubcategoryTwo',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'ageRatingDeclaration',
            'app',
            'appInfoLocalizations',
            'primaryCategory',
            'primarySubcategoryOne',
            'primarySubcategoryTwo',
            'secondaryCategory',
            'secondarySubcategoryOne',
            'secondarySubcategoryTwo',
          ]),
        ),
      ),
      'fields[ageRatingDeclarations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[appCategories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
      ),
      'fields[appInfoLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appInfo',
            'locale',
            'name',
            'privacyPolicyText',
            'privacyPolicyUrl',
            'subtitle',
          ]),
        ),
      ),
      'limit[appInfoLocalizations]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: AppInfoResponseSchema,
})

export const patchV1AppInfosIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppInfoUpdateRequestSchema,
  response: AppInfoResponseSchema,
})

export const getV1AppInfosIdAgeRatingDeclarationHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[ageRatingDeclarations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: AgeRatingDeclarationResponseSchema,
})

export const getV1AppInfosIdAppInfoLocalizationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'filter[locale]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'fields[appInfos]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'ageRatingDeclaration',
            'app',
            'appInfoLocalizations',
            'appStoreAgeRating',
            'appStoreState',
            'brazilAgeRating',
            'kidsAgeBand',
            'primaryCategory',
            'primarySubcategoryOne',
            'primarySubcategoryTwo',
            'secondaryCategory',
            'secondarySubcategoryOne',
            'secondarySubcategoryTwo',
          ]),
        ),
      ),
      'fields[appInfoLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appInfo',
            'locale',
            'name',
            'privacyPolicyText',
            'privacyPolicyUrl',
            'subtitle',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('appInfo')),
      ),
    }),
  ),
  response: AppInfoLocalizationsResponseSchema,
})

export const getV1AppInfosIdPrimaryCategoryHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appCategories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
      ),
    }),
  ),
  response: AppCategoryResponseSchema,
})

export const getV1AppInfosIdPrimarySubcategoryOneHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appCategories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
      ),
    }),
  ),
  response: AppCategoryResponseSchema,
})

export const getV1AppInfosIdPrimarySubcategoryTwoHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appCategories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
      ),
    }),
  ),
  response: AppCategoryResponseSchema,
})

export const getV1AppInfosIdSecondaryCategoryHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appCategories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
      ),
    }),
  ),
  response: AppCategoryResponseSchema,
})

export const getV1AppInfosIdSecondarySubcategoryOneHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appCategories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
      ),
    }),
  ),
  response: AppCategoryResponseSchema,
})

export const getV1AppInfosIdSecondarySubcategoryTwoHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appCategories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
      ),
    }),
  ),
  response: AppCategoryResponseSchema,
})

export const postV1AppPreOrdersHandler = defineHandler({
  json: AppPreOrderCreateRequestSchema,
  response: AppPreOrderResponseSchema,
})

export const getV1AppPreOrdersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appPreOrders]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('app')),
      ),
    }),
  ),
  response: AppPreOrderResponseSchema,
})

export const deleteV1AppPreOrdersIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchV1AppPreOrdersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppPreOrderUpdateRequestSchema,
  response: AppPreOrderResponseSchema,
})

export const postV1AppPreviewSetsHandler = defineHandler({
  json: AppPreviewSetCreateRequestSchema,
  response: AppPreviewSetResponseSchema,
})

export const getV1AppPreviewSetsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appPreviewSets]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization'])),
      ),
      'fields[appPreviews]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appPreviewSet',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'mimeType',
            'previewFrameTimeCode',
            'previewImage',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
            'videoUrl',
          ]),
        ),
      ),
      'limit[appPreviews]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: AppPreviewSetResponseSchema,
})

export const deleteV1AppPreviewSetsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getV1AppPreviewSetsIdAppPreviewsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appPreviews]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appPreviewSet',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'mimeType',
            'previewFrameTimeCode',
            'previewImage',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
            'videoUrl',
          ]),
        ),
      ),
      'fields[appPreviewSets]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('appPreviewSet')),
      ),
    }),
  ),
  response: AppPreviewsResponseSchema,
})

export const getV1AppPreviewSetsIdRelationshipsAppPreviewsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: AppPreviewSetAppPreviewsLinkagesResponseSchema,
})

export const patchV1AppPreviewSetsIdRelationshipsAppPreviewsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppPreviewSetAppPreviewsLinkagesRequestSchema,
})

export const postV1AppPreviewsHandler = defineHandler({
  json: AppPreviewCreateRequestSchema,
  response: AppPreviewResponseSchema,
})

export const getV1AppPreviewsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appPreviews]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appPreviewSet',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'mimeType',
            'previewFrameTimeCode',
            'previewImage',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
            'videoUrl',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('appPreviewSet')),
      ),
    }),
  ),
  response: AppPreviewResponseSchema,
})

export const deleteV1AppPreviewsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchV1AppPreviewsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppPreviewUpdateRequestSchema,
  response: AppPreviewResponseSchema,
})

export const getV1AppPricePointsHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[priceTier]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[territory]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'fields[appPricePoints]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['priceTier', 'territory'])),
      ),
      'fields[territories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('currency')),
      ),
    }),
  ),
  response: AppPricePointsResponseSchema,
})

export const getV1AppPricePointsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appPricePoints]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['priceTier', 'territory'])),
      ),
      'fields[territories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('currency')),
      ),
    }),
  ),
  response: AppPricePointResponseSchema,
})

export const getV1AppPricePointsIdTerritoryHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[territories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('currency')),
      ),
    }),
  ),
  response: TerritoryResponseSchema,
})

export const getV1AppPriceTiersHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[id]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'fields[appPriceTiers]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('pricePoints')),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('pricePoints')),
      ),
      'fields[appPricePoints]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
      ),
      'limit[pricePoints]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: AppPriceTiersResponseSchema,
})

export const getV1AppPriceTiersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appPriceTiers]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('pricePoints')),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('pricePoints')),
      ),
      'fields[appPricePoints]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
      ),
      'limit[pricePoints]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: AppPriceTierResponseSchema,
})

export const getV1AppPriceTiersIdPricePointsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appPricePoints]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: AppPricePointsResponseSchema,
})

export const getV1AppPricesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appPrices]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'priceTier'])),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'priceTier'])),
      ),
    }),
  ),
  response: AppPriceResponseSchema,
})

export const postV1AppScreenshotSetsHandler = defineHandler({
  json: AppScreenshotSetCreateRequestSchema,
  response: AppScreenshotSetResponseSchema,
})

export const getV1AppScreenshotSetsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appScreenshotSets]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['appScreenshots', 'appStoreVersionLocalization'])),
      ),
      'fields[appScreenshots]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appScreenshotSet',
            'assetDeliveryState',
            'assetToken',
            'assetType',
            'fileName',
            'fileSize',
            'imageAsset',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      ),
      'limit[appScreenshots]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: AppScreenshotSetResponseSchema,
})

export const deleteV1AppScreenshotSetsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getV1AppScreenshotSetsIdAppScreenshotsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appScreenshotSets]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
        ),
      ),
      'fields[appScreenshots]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appScreenshotSet',
            'assetDeliveryState',
            'assetToken',
            'assetType',
            'fileName',
            'fileSize',
            'imageAsset',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('appScreenshotSet')),
      ),
    }),
  ),
  response: AppScreenshotsResponseSchema,
})

export const getV1AppScreenshotSetsIdRelationshipsAppScreenshotsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: AppScreenshotSetAppScreenshotsLinkagesResponseSchema,
})

export const patchV1AppScreenshotSetsIdRelationshipsAppScreenshotsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppScreenshotSetAppScreenshotsLinkagesRequestSchema,
})

export const postV1AppScreenshotsHandler = defineHandler({
  json: AppScreenshotCreateRequestSchema,
  response: AppScreenshotResponseSchema,
})

export const getV1AppScreenshotsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appScreenshots]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appScreenshotSet',
            'assetDeliveryState',
            'assetToken',
            'assetType',
            'fileName',
            'fileSize',
            'imageAsset',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('appScreenshotSet')),
      ),
    }),
  ),
  response: AppScreenshotResponseSchema,
})

export const deleteV1AppScreenshotsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const patchV1AppScreenshotsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppScreenshotUpdateRequestSchema,
  response: AppScreenshotResponseSchema,
})

export const postV1AppStoreReviewAttachmentsHandler = defineHandler({
  json: AppStoreReviewAttachmentCreateRequestSchema,
  response: AppStoreReviewAttachmentResponseSchema,
})

export const getV1AppStoreReviewAttachmentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appStoreReviewAttachments]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreReviewDetail',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('appStoreReviewDetail')),
      ),
    }),
  ),
  response: AppStoreReviewAttachmentResponseSchema,
})

export const deleteV1AppStoreReviewAttachmentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const patchV1AppStoreReviewAttachmentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppStoreReviewAttachmentUpdateRequestSchema,
  response: AppStoreReviewAttachmentResponseSchema,
})

export const postV1AppStoreReviewDetailsHandler = defineHandler({
  json: AppStoreReviewDetailCreateRequestSchema,
  response: AppStoreReviewDetailResponseSchema,
})

export const getV1AppStoreReviewDetailsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appStoreReviewDetails]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreReviewAttachments',
            'appStoreVersion',
            'contactEmail',
            'contactFirstName',
            'contactLastName',
            'contactPhone',
            'demoAccountName',
            'demoAccountPassword',
            'demoAccountRequired',
            'notes',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['appStoreReviewAttachments', 'appStoreVersion'])),
      ),
      'fields[appStoreReviewAttachments]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreReviewDetail',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      ),
      'limit[appStoreReviewAttachments]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: AppStoreReviewDetailResponseSchema,
})

export const patchV1AppStoreReviewDetailsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppStoreReviewDetailUpdateRequestSchema,
  response: AppStoreReviewDetailResponseSchema,
})

export const getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appStoreReviewDetails]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreReviewAttachments',
            'appStoreVersion',
            'contactEmail',
            'contactFirstName',
            'contactLastName',
            'contactPhone',
            'demoAccountName',
            'demoAccountPassword',
            'demoAccountRequired',
            'notes',
          ]),
        ),
      ),
      'fields[appStoreReviewAttachments]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreReviewDetail',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('appStoreReviewDetail')),
      ),
    }),
  ),
  response: AppStoreReviewAttachmentsResponseSchema,
})

export const postV1AppStoreVersionLocalizationsHandler = defineHandler({
  json: AppStoreVersionLocalizationCreateRequestSchema,
  response: AppStoreVersionLocalizationResponseSchema,
})

export const getV1AppStoreVersionLocalizationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appStoreVersionLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appPreviewSets',
            'appScreenshotSets',
            'appStoreVersion',
            'description',
            'keywords',
            'locale',
            'marketingUrl',
            'promotionalText',
            'supportUrl',
            'whatsNew',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['appPreviewSets', 'appScreenshotSets', 'appStoreVersion'])),
      ),
      'fields[appScreenshotSets]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
        ),
      ),
      'fields[appPreviewSets]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
      ),
      'limit[appPreviewSets]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[appScreenshotSets]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: AppStoreVersionLocalizationResponseSchema,
})

export const deleteV1AppStoreVersionLocalizationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const patchV1AppStoreVersionLocalizationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppStoreVersionLocalizationUpdateRequestSchema,
  response: AppStoreVersionLocalizationResponseSchema,
})

export const getV1AppStoreVersionLocalizationsIdAppPreviewSetsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'filter[previewType]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'IPHONE_65',
            'IPHONE_58',
            'IPHONE_55',
            'IPHONE_47',
            'IPHONE_40',
            'IPHONE_35',
            'IPAD_PRO_3GEN_129',
            'IPAD_PRO_3GEN_11',
            'IPAD_PRO_129',
            'IPAD_105',
            'IPAD_97',
            'DESKTOP',
            'WATCH_SERIES_4',
            'WATCH_SERIES_3',
            'APPLE_TV',
          ]),
        ),
      ),
      'fields[appStoreVersionLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appPreviewSets',
            'appScreenshotSets',
            'appStoreVersion',
            'description',
            'keywords',
            'locale',
            'marketingUrl',
            'promotionalText',
            'supportUrl',
            'whatsNew',
          ]),
        ),
      ),
      'fields[appPreviews]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appPreviewSet',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'mimeType',
            'previewFrameTimeCode',
            'previewImage',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
            'videoUrl',
          ]),
        ),
      ),
      'fields[appPreviewSets]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['appPreviews', 'appStoreVersionLocalization'])),
      ),
    }),
  ),
  response: AppPreviewSetsResponseSchema,
})

export const getV1AppStoreVersionLocalizationsIdAppScreenshotSetsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'filter[screenshotDisplayType]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[appStoreVersionLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appPreviewSets',
            'appScreenshotSets',
            'appStoreVersion',
            'description',
            'keywords',
            'locale',
            'marketingUrl',
            'promotionalText',
            'supportUrl',
            'whatsNew',
          ]),
        ),
      ),
      'fields[appScreenshotSets]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType']),
        ),
      ),
      'fields[appScreenshots]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appScreenshotSet',
            'assetDeliveryState',
            'assetToken',
            'assetType',
            'fileName',
            'fileSize',
            'imageAsset',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['appScreenshots', 'appStoreVersionLocalization'])),
      ),
    }),
  ),
  response: AppScreenshotSetsResponseSchema,
})

export const postV1AppStoreVersionPhasedReleasesHandler = defineHandler({
  json: AppStoreVersionPhasedReleaseCreateRequestSchema,
  response: AppStoreVersionPhasedReleaseResponseSchema,
})

export const deleteV1AppStoreVersionPhasedReleasesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const patchV1AppStoreVersionPhasedReleasesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppStoreVersionPhasedReleaseUpdateRequestSchema,
  response: AppStoreVersionPhasedReleaseResponseSchema,
})

export const postV1AppStoreVersionSubmissionsHandler = defineHandler({
  json: AppStoreVersionSubmissionCreateRequestSchema,
  response: AppStoreVersionSubmissionResponseSchema,
})

export const deleteV1AppStoreVersionSubmissionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postV1AppStoreVersionsHandler = defineHandler({
  json: AppStoreVersionCreateRequestSchema,
  response: AppStoreVersionResponseSchema,
})

export const getV1AppStoreVersionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appStoreVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'idfaDeclaration',
            'routingAppCoverage',
          ]),
        ),
      ),
      'fields[appStoreVersionLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appPreviewSets',
            'appScreenshotSets',
            'appStoreVersion',
            'description',
            'keywords',
            'locale',
            'marketingUrl',
            'promotionalText',
            'supportUrl',
            'whatsNew',
          ]),
        ),
      ),
      'fields[idfaDeclarations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreVersion',
            'attributesActionWithPreviousAd',
            'attributesAppInstallationToPreviousAd',
            'honorsLimitedAdTracking',
            'servesAds',
          ]),
        ),
      ),
      'fields[routingAppCoverages]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreVersion',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      ),
      'fields[appStoreVersionPhasedReleases]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreVersion',
            'currentDayNumber',
            'phasedReleaseState',
            'startDate',
            'totalPauseDuration',
          ]),
        ),
      ),
      'fields[ageRatingDeclarations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'alcoholTobaccoOrDrugUseOrReferences',
            'gamblingAndContests',
            'gamblingSimulated',
            'horrorOrFearThemes',
            'kidsAgeBand',
            'matureOrSuggestiveThemes',
            'medicalOrTreatmentInformation',
            'profanityOrCrudeHumor',
            'sexualContentGraphicAndNudity',
            'sexualContentOrNudity',
            'unrestrictedWebAccess',
            'violenceCartoonOrFantasy',
            'violenceRealistic',
            'violenceRealisticProlongedGraphicOrSadistic',
          ]),
        ),
      ),
      'fields[appStoreReviewDetails]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreReviewAttachments',
            'appStoreVersion',
            'contactEmail',
            'contactFirstName',
            'contactLastName',
            'contactPhone',
            'demoAccountName',
            'demoAccountPassword',
            'demoAccountRequired',
            'notes',
          ]),
        ),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[appStoreVersionSubmissions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('appStoreVersion')),
      ),
      'limit[appStoreVersionLocalizations]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: AppStoreVersionResponseSchema,
})

export const deleteV1AppStoreVersionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const patchV1AppStoreVersionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppStoreVersionUpdateRequestSchema,
  response: AppStoreVersionResponseSchema,
})

export const getV1AppStoreVersionsIdAgeRatingDeclarationHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[ageRatingDeclarations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'alcoholTobaccoOrDrugUseOrReferences',
            'gamblingAndContests',
            'gamblingSimulated',
            'horrorOrFearThemes',
            'kidsAgeBand',
            'matureOrSuggestiveThemes',
            'medicalOrTreatmentInformation',
            'profanityOrCrudeHumor',
            'sexualContentGraphicAndNudity',
            'sexualContentOrNudity',
            'unrestrictedWebAccess',
            'violenceCartoonOrFantasy',
            'violenceRealistic',
            'violenceRealisticProlongedGraphicOrSadistic',
          ]),
        ),
      ),
    }),
  ),
  response: AgeRatingDeclarationResponseSchema,
})

export const getV1AppStoreVersionsIdAppStoreReviewDetailHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appStoreReviewDetails]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreReviewAttachments',
            'appStoreVersion',
            'contactEmail',
            'contactFirstName',
            'contactLastName',
            'contactPhone',
            'demoAccountName',
            'demoAccountPassword',
            'demoAccountRequired',
            'notes',
          ]),
        ),
      ),
      'fields[appStoreVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[appStoreReviewAttachments]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreReviewDetail',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['appStoreReviewAttachments', 'appStoreVersion'])),
      ),
    }),
  ),
  response: AppStoreReviewDetailResponseSchema,
})

export const getV1AppStoreVersionsIdAppStoreVersionLocalizationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appStoreVersionLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appPreviewSets',
            'appScreenshotSets',
            'appStoreVersion',
            'description',
            'keywords',
            'locale',
            'marketingUrl',
            'promotionalText',
            'supportUrl',
            'whatsNew',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: AppStoreVersionLocalizationsResponseSchema,
})

export const getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appStoreVersionPhasedReleases]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreVersion',
            'currentDayNumber',
            'phasedReleaseState',
            'startDate',
            'totalPauseDuration',
          ]),
        ),
      ),
    }),
  ),
  response: AppStoreVersionPhasedReleaseResponseSchema,
})

export const getV1AppStoreVersionsIdAppStoreVersionSubmissionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appStoreVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[appStoreVersionSubmissions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('appStoreVersion')),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('appStoreVersion')),
      ),
    }),
  ),
  response: AppStoreVersionSubmissionResponseSchema,
})

export const getV1AppStoreVersionsIdBuildHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: BuildResponseSchema,
})

export const getV1AppStoreVersionsIdIdfaDeclarationHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[idfaDeclarations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreVersion',
            'attributesActionWithPreviousAd',
            'attributesAppInstallationToPreviousAd',
            'honorsLimitedAdTracking',
            'servesAds',
          ]),
        ),
      ),
    }),
  ),
  response: IdfaDeclarationResponseSchema,
})

export const getV1AppStoreVersionsIdRelationshipsBuildHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AppStoreVersionBuildLinkageResponseSchema,
})

export const patchV1AppStoreVersionsIdRelationshipsBuildHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppStoreVersionBuildLinkageRequestSchema,
})

export const getV1AppStoreVersionsIdRoutingAppCoverageHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[routingAppCoverages]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreVersion',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      ),
    }),
  ),
  response: RoutingAppCoverageResponseSchema,
})

export const getV1AppsHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[appStoreVersions.appStoreState]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'filter[appStoreVersions.platform]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
      ),
      'filter[bundleId]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[name]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[sku]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[appStoreVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[id]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'exists[gameCenterEnabledVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['bundleId', '-bundleId', 'name', '-name', 'sku', '-sku'])),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appInfos',
            'appStoreVersions',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'builds',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'preOrder',
            'preReleaseVersions',
            'prices',
          ]),
        ),
      ),
      'fields[betaGroups]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'betaTesters',
            'builds',
            'createdDate',
            'feedbackEnabled',
            'isInternalGroup',
            'name',
            'publicLink',
            'publicLinkEnabled',
            'publicLinkId',
            'publicLinkLimit',
            'publicLinkLimitEnabled',
          ]),
        ),
      ),
      'fields[perfPowerMetrics]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
      ),
      'fields[appInfos]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'ageRatingDeclaration',
            'app',
            'appInfoLocalizations',
            'appStoreAgeRating',
            'appStoreState',
            'brazilAgeRating',
            'kidsAgeBand',
            'primaryCategory',
            'primarySubcategoryOne',
            'primarySubcategoryTwo',
            'secondaryCategory',
            'secondarySubcategoryOne',
            'secondarySubcategoryTwo',
          ]),
        ),
      ),
      'fields[appPreOrders]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
      ),
      'fields[preReleaseVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
      ),
      'fields[appPrices]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'priceTier'])),
      ),
      'fields[inAppPurchases]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
      ),
      'fields[betaAppReviewDetails]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'contactEmail',
            'contactFirstName',
            'contactLastName',
            'contactPhone',
            'demoAccountName',
            'demoAccountPassword',
            'demoAccountRequired',
            'notes',
          ]),
        ),
      ),
      'fields[territories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('currency')),
      ),
      'fields[gameCenterEnabledVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
        ),
      ),
      'fields[appStoreVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[betaAppLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'description',
            'feedbackEmail',
            'locale',
            'marketingUrl',
            'privacyPolicyUrl',
            'tvOsPrivacyPolicy',
          ]),
        ),
      ),
      'fields[betaLicenseAgreements]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['agreementText', 'app'])),
      ),
      'fields[endUserLicenseAgreements]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['agreementText', 'app', 'territories'])),
      ),
      'limit[appInfos]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[appStoreVersions]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[availableTerritories]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[betaAppLocalizations]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[betaGroups]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[builds]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[gameCenterEnabledVersions]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[inAppPurchases]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[preReleaseVersions]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[prices]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: AppsResponseSchema,
})

export const getV1AppsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appInfos',
            'appStoreVersions',
            'availableTerritories',
            'betaAppLocalizations',
            'betaAppReviewDetail',
            'betaGroups',
            'betaLicenseAgreement',
            'builds',
            'endUserLicenseAgreement',
            'gameCenterEnabledVersions',
            'inAppPurchases',
            'preOrder',
            'preReleaseVersions',
            'prices',
          ]),
        ),
      ),
      'fields[betaGroups]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'betaTesters',
            'builds',
            'createdDate',
            'feedbackEnabled',
            'isInternalGroup',
            'name',
            'publicLink',
            'publicLinkEnabled',
            'publicLinkId',
            'publicLinkLimit',
            'publicLinkLimitEnabled',
          ]),
        ),
      ),
      'fields[perfPowerMetrics]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
      ),
      'fields[appInfos]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'ageRatingDeclaration',
            'app',
            'appInfoLocalizations',
            'appStoreAgeRating',
            'appStoreState',
            'brazilAgeRating',
            'kidsAgeBand',
            'primaryCategory',
            'primarySubcategoryOne',
            'primarySubcategoryTwo',
            'secondaryCategory',
            'secondarySubcategoryOne',
            'secondarySubcategoryTwo',
          ]),
        ),
      ),
      'fields[appPreOrders]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
      ),
      'fields[preReleaseVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
      ),
      'fields[appPrices]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'priceTier'])),
      ),
      'fields[inAppPurchases]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
      ),
      'fields[betaAppReviewDetails]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'contactEmail',
            'contactFirstName',
            'contactLastName',
            'contactPhone',
            'demoAccountName',
            'demoAccountPassword',
            'demoAccountRequired',
            'notes',
          ]),
        ),
      ),
      'fields[territories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('currency')),
      ),
      'fields[gameCenterEnabledVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
        ),
      ),
      'fields[appStoreVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[betaAppLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'description',
            'feedbackEmail',
            'locale',
            'marketingUrl',
            'privacyPolicyUrl',
            'tvOsPrivacyPolicy',
          ]),
        ),
      ),
      'fields[betaLicenseAgreements]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['agreementText', 'app'])),
      ),
      'fields[endUserLicenseAgreements]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['agreementText', 'app', 'territories'])),
      ),
      'limit[appInfos]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[appStoreVersions]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[availableTerritories]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[betaAppLocalizations]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[betaGroups]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[builds]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[gameCenterEnabledVersions]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[inAppPurchases]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[preReleaseVersions]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[prices]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: AppResponseSchema,
})

export const patchV1AppsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppUpdateRequestSchema,
  response: AppResponseSchema,
})

export const getV1AppsIdAppInfosHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[ageRatingDeclarations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[appInfos]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'ageRatingDeclaration',
            'app',
            'appInfoLocalizations',
            'appStoreAgeRating',
            'appStoreState',
            'brazilAgeRating',
            'kidsAgeBand',
            'primaryCategory',
            'primarySubcategoryOne',
            'primarySubcategoryTwo',
            'secondaryCategory',
            'secondarySubcategoryOne',
            'secondarySubcategoryTwo',
          ]),
        ),
      ),
      'fields[appCategories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['parent', 'platforms', 'subcategories'])),
      ),
      'fields[appInfoLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appInfo',
            'locale',
            'name',
            'privacyPolicyText',
            'privacyPolicyUrl',
            'subtitle',
          ]),
        ),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'appInfoLocalizations',
            'primaryCategory',
            'primarySubcategoryOne',
            'primarySubcategoryTwo',
            'secondaryCategory',
            'secondarySubcategoryOne',
            'secondarySubcategoryTwo',
          ]),
        ),
      ),
    }),
  ),
  response: AppInfosResponseSchema,
})

export const getV1AppsIdAppStoreVersionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'filter[appStoreState]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'filter[platform]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
      ),
      'filter[versionString]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[id]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'fields[idfaDeclarations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreVersion',
            'attributesActionWithPreviousAd',
            'attributesAppInstallationToPreviousAd',
            'honorsLimitedAdTracking',
            'servesAds',
          ]),
        ),
      ),
      'fields[appStoreVersionLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appPreviewSets',
            'appScreenshotSets',
            'appStoreVersion',
            'description',
            'keywords',
            'locale',
            'marketingUrl',
            'promotionalText',
            'supportUrl',
            'whatsNew',
          ]),
        ),
      ),
      'fields[routingAppCoverages]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreVersion',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      ),
      'fields[appStoreVersionPhasedReleases]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreVersion',
            'currentDayNumber',
            'phasedReleaseState',
            'startDate',
            'totalPauseDuration',
          ]),
        ),
      ),
      'fields[ageRatingDeclarations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'alcoholTobaccoOrDrugUseOrReferences',
            'gamblingAndContests',
            'gamblingSimulated',
            'horrorOrFearThemes',
            'kidsAgeBand',
            'matureOrSuggestiveThemes',
            'medicalOrTreatmentInformation',
            'profanityOrCrudeHumor',
            'sexualContentGraphicAndNudity',
            'sexualContentOrNudity',
            'unrestrictedWebAccess',
            'violenceCartoonOrFantasy',
            'violenceRealistic',
            'violenceRealisticProlongedGraphicOrSadistic',
          ]),
        ),
      ),
      'fields[appStoreReviewDetails]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreReviewAttachments',
            'appStoreVersion',
            'contactEmail',
            'contactFirstName',
            'contactLastName',
            'contactPhone',
            'demoAccountName',
            'demoAccountPassword',
            'demoAccountRequired',
            'notes',
          ]),
        ),
      ),
      'fields[appStoreVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[appStoreVersionSubmissions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('appStoreVersion')),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'ageRatingDeclaration',
            'app',
            'appStoreReviewDetail',
            'appStoreVersionLocalizations',
            'appStoreVersionPhasedRelease',
            'appStoreVersionSubmission',
            'build',
            'idfaDeclaration',
            'routingAppCoverage',
          ]),
        ),
      ),
    }),
  ),
  response: AppStoreVersionsResponseSchema,
})

export const getV1AppsIdAvailableTerritoriesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[territories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('currency')),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: TerritoriesResponseSchema,
})

export const getV1AppsIdBetaAppLocalizationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaAppLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'description',
            'feedbackEmail',
            'locale',
            'marketingUrl',
            'privacyPolicyUrl',
            'tvOsPrivacyPolicy',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BetaAppLocalizationsResponseSchema,
})

export const getV1AppsIdBetaAppReviewDetailHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaAppReviewDetails]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'contactEmail',
            'contactFirstName',
            'contactLastName',
            'contactPhone',
            'demoAccountName',
            'demoAccountPassword',
            'demoAccountRequired',
            'notes',
          ]),
        ),
      ),
    }),
  ),
  response: BetaAppReviewDetailResponseSchema,
})

export const getV1AppsIdBetaGroupsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaGroups]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'betaTesters',
            'builds',
            'createdDate',
            'feedbackEnabled',
            'isInternalGroup',
            'name',
            'publicLink',
            'publicLinkEnabled',
            'publicLinkId',
            'publicLinkLimit',
            'publicLinkLimitEnabled',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BetaGroupsResponseSchema,
})

export const getV1AppsIdBetaLicenseAgreementHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaLicenseAgreements]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['agreementText', 'app'])),
      ),
    }),
  ),
  response: BetaLicenseAgreementResponseSchema,
})

export const getV1AppsIdBuildsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BuildsResponseSchema,
})

export const getV1AppsIdEndUserLicenseAgreementHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[endUserLicenseAgreements]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['agreementText', 'app', 'territories'])),
      ),
    }),
  ),
  response: EndUserLicenseAgreementResponseSchema,
})

export const getV1AppsIdGameCenterEnabledVersionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'filter[platform]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
      ),
      'filter[versionString]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[id]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['versionString', '-versionString'])),
      ),
      'fields[gameCenterEnabledVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
        ),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'compatibleVersions'])),
      ),
    }),
  ),
  response: GameCenterEnabledVersionsResponseSchema,
})

export const getV1AppsIdInAppPurchasesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'filter[inAppPurchaseType]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
            'NON_CONSUMABLE',
            'CONSUMABLE',
            'NON_RENEWING_SUBSCRIPTION',
            'FREE_SUBSCRIPTION',
          ]),
        ),
      ),
      'filter[canBeSubmitted]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'inAppPurchaseType',
            '-inAppPurchaseType',
            'productId',
            '-productId',
            'referenceName',
            '-referenceName',
          ]),
        ),
      ),
      'fields[inAppPurchases]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('apps')),
      ),
    }),
  ),
  response: InAppPurchasesResponseSchema,
})

export const getV1AppsIdPerfPowerMetricsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'filter[deviceType]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[metricType]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION']),
        ),
      ),
      'filter[platform]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('IOS')),
      ),
    }),
  ),
  response: PerfPowerMetricsResponseSchema,
})

export const getV1AppsIdPreOrderHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appPreOrders]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
      ),
    }),
  ),
  response: AppPreOrderResponseSchema,
})

export const getV1AppsIdPreReleaseVersionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[preReleaseVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: PreReleaseVersionsResponseSchema,
})

export const getV1AppsIdPricesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appPrices]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'priceTier'])),
      ),
      'fields[appPriceTiers]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('pricePoints')),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'priceTier'])),
      ),
    }),
  ),
  response: AppPricesResponseSchema,
})

export const deleteV1AppsIdRelationshipsBetaTestersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AppBetaTestersLinkagesRequestSchema,
})

export const getV1BetaAppLocalizationsHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[locale]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[app]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'fields[betaAppLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'description',
            'feedbackEmail',
            'locale',
            'marketingUrl',
            'privacyPolicyUrl',
            'tvOsPrivacyPolicy',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('app')),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: BetaAppLocalizationsResponseSchema,
})

export const postV1BetaAppLocalizationsHandler = defineHandler({
  json: BetaAppLocalizationCreateRequestSchema,
  response: BetaAppLocalizationResponseSchema,
})

export const getV1BetaAppLocalizationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaAppLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'description',
            'feedbackEmail',
            'locale',
            'marketingUrl',
            'privacyPolicyUrl',
            'tvOsPrivacyPolicy',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('app')),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: BetaAppLocalizationResponseSchema,
})

export const deleteV1BetaAppLocalizationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const patchV1BetaAppLocalizationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BetaAppLocalizationUpdateRequestSchema,
  response: BetaAppLocalizationResponseSchema,
})

export const getV1BetaAppLocalizationsIdAppHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: AppResponseSchema,
})

export const getV1BetaAppReviewDetailsHandler = defineHandler({
  query: v.object({
    'filter[app]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    'fields[betaAppReviewDetails]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'contactEmail',
            'contactFirstName',
            'contactLastName',
            'contactPhone',
            'demoAccountName',
            'demoAccountPassword',
            'demoAccountRequired',
            'notes',
          ]),
        ),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('app')),
      ),
    ),
    'fields[apps]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    ),
  }),
  response: BetaAppReviewDetailsResponseSchema,
})

export const getV1BetaAppReviewDetailsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaAppReviewDetails]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'contactEmail',
            'contactFirstName',
            'contactLastName',
            'contactPhone',
            'demoAccountName',
            'demoAccountPassword',
            'demoAccountRequired',
            'notes',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('app')),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: BetaAppReviewDetailResponseSchema,
})

export const patchV1BetaAppReviewDetailsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BetaAppReviewDetailUpdateRequestSchema,
  response: BetaAppReviewDetailResponseSchema,
})

export const getV1BetaAppReviewDetailsIdAppHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: AppResponseSchema,
})

export const getV1BetaAppReviewSubmissionsHandler = defineHandler({
  query: v.object({
    'filter[betaReviewState]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'])),
      ),
    ),
    'filter[build]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    'fields[betaAppReviewSubmissions]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['betaReviewState', 'build'])),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('build')),
      ),
    ),
    'fields[builds]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    ),
  }),
  response: BetaAppReviewSubmissionsResponseSchema,
})

export const postV1BetaAppReviewSubmissionsHandler = defineHandler({
  json: BetaAppReviewSubmissionCreateRequestSchema,
  response: BetaAppReviewSubmissionResponseSchema,
})

export const getV1BetaAppReviewSubmissionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaAppReviewSubmissions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['betaReviewState', 'build'])),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('build')),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: BetaAppReviewSubmissionResponseSchema,
})

export const getV1BetaAppReviewSubmissionsIdBuildHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: BuildResponseSchema,
})

export const getV1BetaBuildLocalizationsHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[locale]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[build]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'fields[betaBuildLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['build', 'locale', 'whatsNew'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('build')),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: BetaBuildLocalizationsResponseSchema,
})

export const postV1BetaBuildLocalizationsHandler = defineHandler({
  json: BetaBuildLocalizationCreateRequestSchema,
  response: BetaBuildLocalizationResponseSchema,
})

export const getV1BetaBuildLocalizationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaBuildLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['build', 'locale', 'whatsNew'])),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('build')),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: BetaBuildLocalizationResponseSchema,
})

export const deleteV1BetaBuildLocalizationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const patchV1BetaBuildLocalizationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BetaBuildLocalizationUpdateRequestSchema,
  response: BetaBuildLocalizationResponseSchema,
})

export const getV1BetaBuildLocalizationsIdBuildHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: BuildResponseSchema,
})

export const getV1BetaGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[isInternalGroup]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[name]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[publicLink]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[publicLinkEnabled]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[publicLinkLimitEnabled]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[app]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[id]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'createdDate',
            '-createdDate',
            'name',
            '-name',
            'publicLinkEnabled',
            '-publicLinkEnabled',
            'publicLinkLimit',
            '-publicLinkLimit',
          ]),
        ),
      ),
      'fields[betaGroups]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'betaTesters',
            'builds',
            'createdDate',
            'feedbackEnabled',
            'isInternalGroup',
            'name',
            'publicLink',
            'publicLinkEnabled',
            'publicLinkId',
            'publicLinkLimit',
            'publicLinkLimitEnabled',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'betaTesters', 'builds'])),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[betaTesters]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'apps',
            'betaGroups',
            'builds',
            'email',
            'firstName',
            'inviteType',
            'lastName',
          ]),
        ),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'limit[betaTesters]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[builds]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(1000),
      ),
    }),
  ),
  response: BetaGroupsResponseSchema,
})

export const postV1BetaGroupsHandler = defineHandler({
  json: BetaGroupCreateRequestSchema,
  response: BetaGroupResponseSchema,
})

export const getV1BetaGroupsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaGroups]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'betaTesters',
            'builds',
            'createdDate',
            'feedbackEnabled',
            'isInternalGroup',
            'name',
            'publicLink',
            'publicLinkEnabled',
            'publicLinkId',
            'publicLinkLimit',
            'publicLinkLimitEnabled',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'betaTesters', 'builds'])),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[betaTesters]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'apps',
            'betaGroups',
            'builds',
            'email',
            'firstName',
            'inviteType',
            'lastName',
          ]),
        ),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'limit[betaTesters]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[builds]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(1000),
      ),
    }),
  ),
  response: BetaGroupResponseSchema,
})

export const deleteV1BetaGroupsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchV1BetaGroupsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BetaGroupUpdateRequestSchema,
  response: BetaGroupResponseSchema,
})

export const getV1BetaGroupsIdAppHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: AppResponseSchema,
})

export const getV1BetaGroupsIdBetaTestersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaTesters]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'apps',
            'betaGroups',
            'builds',
            'email',
            'firstName',
            'inviteType',
            'lastName',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BetaTestersResponseSchema,
})

export const getV1BetaGroupsIdBuildsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BuildsResponseSchema,
})

export const getV1BetaGroupsIdRelationshipsBetaTestersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BetaGroupBetaTestersLinkagesResponseSchema,
})

export const postV1BetaGroupsIdRelationshipsBetaTestersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BetaGroupBetaTestersLinkagesRequestSchema,
})

export const deleteV1BetaGroupsIdRelationshipsBetaTestersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BetaGroupBetaTestersLinkagesRequestSchema,
})

export const getV1BetaGroupsIdRelationshipsBuildsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BetaGroupBuildsLinkagesResponseSchema,
})

export const postV1BetaGroupsIdRelationshipsBuildsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BetaGroupBuildsLinkagesRequestSchema,
})

export const deleteV1BetaGroupsIdRelationshipsBuildsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BetaGroupBuildsLinkagesRequestSchema,
})

export const getV1BetaLicenseAgreementsHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[app]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'fields[betaLicenseAgreements]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['agreementText', 'app'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('app')),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: BetaLicenseAgreementsResponseSchema,
})

export const getV1BetaLicenseAgreementsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaLicenseAgreements]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['agreementText', 'app'])),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('app')),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: BetaLicenseAgreementResponseSchema,
})

export const patchV1BetaLicenseAgreementsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BetaLicenseAgreementUpdateRequestSchema,
  response: BetaLicenseAgreementResponseSchema,
})

export const getV1BetaLicenseAgreementsIdAppHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: AppResponseSchema,
})

export const postV1BetaTesterInvitationsHandler = defineHandler({
  json: BetaTesterInvitationCreateRequestSchema,
  response: BetaTesterInvitationResponseSchema,
})

export const getV1BetaTestersHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[email]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[firstName]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[inviteType]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['EMAIL', 'PUBLIC_LINK'])),
      ),
      'filter[lastName]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[betaGroups]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'email',
            '-email',
            'firstName',
            '-firstName',
            'inviteType',
            '-inviteType',
            'lastName',
            '-lastName',
          ]),
        ),
      ),
      'fields[betaTesters]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'apps',
            'betaGroups',
            'builds',
            'email',
            'firstName',
            'inviteType',
            'lastName',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['apps', 'betaGroups', 'builds'])),
      ),
      'fields[betaGroups]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'betaTesters',
            'builds',
            'createdDate',
            'feedbackEnabled',
            'isInternalGroup',
            'name',
            'publicLink',
            'publicLinkEnabled',
            'publicLinkId',
            'publicLinkLimit',
            'publicLinkLimitEnabled',
          ]),
        ),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'limit[apps]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[betaGroups]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[builds]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: BetaTestersResponseSchema,
})

export const postV1BetaTestersHandler = defineHandler({
  json: BetaTesterCreateRequestSchema,
  response: BetaTesterResponseSchema,
})

export const getV1BetaTestersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaTesters]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'apps',
            'betaGroups',
            'builds',
            'email',
            'firstName',
            'inviteType',
            'lastName',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['apps', 'betaGroups', 'builds'])),
      ),
      'fields[betaGroups]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'betaTesters',
            'builds',
            'createdDate',
            'feedbackEnabled',
            'isInternalGroup',
            'name',
            'publicLink',
            'publicLinkEnabled',
            'publicLinkId',
            'publicLinkLimit',
            'publicLinkLimitEnabled',
          ]),
        ),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'limit[apps]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[betaGroups]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[builds]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: BetaTesterResponseSchema,
})

export const deleteV1BetaTestersIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getV1BetaTestersIdAppsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: AppsResponseSchema,
})

export const getV1BetaTestersIdBetaGroupsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaGroups]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'betaTesters',
            'builds',
            'createdDate',
            'feedbackEnabled',
            'isInternalGroup',
            'name',
            'publicLink',
            'publicLinkEnabled',
            'publicLinkId',
            'publicLinkLimit',
            'publicLinkLimitEnabled',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BetaGroupsResponseSchema,
})

export const getV1BetaTestersIdBuildsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BuildsResponseSchema,
})

export const getV1BetaTestersIdRelationshipsAppsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BetaTesterAppsLinkagesResponseSchema,
})

export const deleteV1BetaTestersIdRelationshipsAppsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BetaTesterAppsLinkagesRequestSchema,
})

export const getV1BetaTestersIdRelationshipsBetaGroupsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BetaTesterBetaGroupsLinkagesResponseSchema,
})

export const postV1BetaTestersIdRelationshipsBetaGroupsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BetaTesterBetaGroupsLinkagesRequestSchema,
})

export const deleteV1BetaTestersIdRelationshipsBetaGroupsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BetaTesterBetaGroupsLinkagesRequestSchema,
})

export const getV1BetaTestersIdRelationshipsBuildsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BetaTesterBuildsLinkagesResponseSchema,
})

export const postV1BetaTestersIdRelationshipsBuildsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BetaTesterBuildsLinkagesRequestSchema,
})

export const deleteV1BetaTestersIdRelationshipsBuildsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BetaTesterBuildsLinkagesRequestSchema,
})

export const getV1BuildBetaDetailsHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[build]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[id]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'fields[buildBetaDetails]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('build')),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: BuildBetaDetailsResponseSchema,
})

export const getV1BuildBetaDetailsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[buildBetaDetails]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('build')),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: BuildBetaDetailResponseSchema,
})

export const patchV1BuildBetaDetailsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BuildBetaDetailUpdateRequestSchema,
  response: BuildBetaDetailResponseSchema,
})

export const getV1BuildBetaDetailsIdBuildHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: BuildResponseSchema,
})

export const postV1BuildBetaNotificationsHandler = defineHandler({
  json: BuildBetaNotificationCreateRequestSchema,
  response: BuildBetaNotificationResponseSchema,
})

export const getV1BuildsHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[betaAppReviewSubmission.betaReviewState]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'])),
      ),
      'filter[expired]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[preReleaseVersion.platform]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
      ),
      'filter[preReleaseVersion.version]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[processingState]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
      ),
      'filter[usesNonExemptEncryption]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[version]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[app]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[appStoreVersion]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[betaGroups]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[preReleaseVersion]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[id]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'preReleaseVersion',
            '-preReleaseVersion',
            'uploadedDate',
            '-uploadedDate',
            'version',
            '-version',
          ]),
        ),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'buildBetaDetail',
            'icons',
            'individualTesters',
            'preReleaseVersion',
          ]),
        ),
      ),
      'fields[appEncryptionDeclarations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'appEncryptionDeclarationState',
            'availableOnFrenchStore',
            'builds',
            'codeValue',
            'containsProprietaryCryptography',
            'containsThirdPartyCryptography',
            'documentName',
            'documentType',
            'documentUrl',
            'exempt',
            'platform',
            'uploadedDate',
            'usesEncryption',
          ]),
        ),
      ),
      'fields[betaAppReviewSubmissions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['betaReviewState', 'build'])),
      ),
      'fields[buildBetaDetails]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
        ),
      ),
      'fields[buildIcons]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['iconAsset', 'iconType'])),
      ),
      'fields[perfPowerMetrics]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
      ),
      'fields[preReleaseVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
      ),
      'fields[appStoreVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[diagnosticSignatures]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['diagnosticType', 'logs', 'signature', 'weight'])),
      ),
      'fields[betaTesters]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'apps',
            'betaGroups',
            'builds',
            'email',
            'firstName',
            'inviteType',
            'lastName',
          ]),
        ),
      ),
      'fields[betaBuildLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['build', 'locale', 'whatsNew'])),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'limit[betaBuildLocalizations]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[icons]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[individualTesters]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: BuildsResponseSchema,
})

export const getV1BuildsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'appEncryptionDeclaration',
            'appStoreVersion',
            'betaAppReviewSubmission',
            'betaBuildLocalizations',
            'buildBetaDetail',
            'icons',
            'individualTesters',
            'preReleaseVersion',
          ]),
        ),
      ),
      'fields[appEncryptionDeclarations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'appEncryptionDeclarationState',
            'availableOnFrenchStore',
            'builds',
            'codeValue',
            'containsProprietaryCryptography',
            'containsThirdPartyCryptography',
            'documentName',
            'documentType',
            'documentUrl',
            'exempt',
            'platform',
            'uploadedDate',
            'usesEncryption',
          ]),
        ),
      ),
      'fields[betaAppReviewSubmissions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['betaReviewState', 'build'])),
      ),
      'fields[buildBetaDetails]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
        ),
      ),
      'fields[buildIcons]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['iconAsset', 'iconType'])),
      ),
      'fields[perfPowerMetrics]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['deviceType', 'metricType', 'platform'])),
      ),
      'fields[preReleaseVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
      ),
      'fields[appStoreVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[diagnosticSignatures]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['diagnosticType', 'logs', 'signature', 'weight'])),
      ),
      'fields[betaTesters]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'apps',
            'betaGroups',
            'builds',
            'email',
            'firstName',
            'inviteType',
            'lastName',
          ]),
        ),
      ),
      'fields[betaBuildLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['build', 'locale', 'whatsNew'])),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'limit[betaBuildLocalizations]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[icons]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[individualTesters]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: BuildResponseSchema,
})

export const patchV1BuildsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BuildUpdateRequestSchema,
  response: BuildResponseSchema,
})

export const getV1BuildsIdAppHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: AppResponseSchema,
})

export const getV1BuildsIdAppEncryptionDeclarationHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appEncryptionDeclarations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'appEncryptionDeclarationState',
            'availableOnFrenchStore',
            'builds',
            'codeValue',
            'containsProprietaryCryptography',
            'containsThirdPartyCryptography',
            'documentName',
            'documentType',
            'documentUrl',
            'exempt',
            'platform',
            'uploadedDate',
            'usesEncryption',
          ]),
        ),
      ),
    }),
  ),
  response: AppEncryptionDeclarationResponseSchema,
})

export const getV1BuildsIdAppStoreVersionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[appStoreVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: AppStoreVersionResponseSchema,
})

export const getV1BuildsIdBetaAppReviewSubmissionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaAppReviewSubmissions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['betaReviewState', 'build'])),
      ),
    }),
  ),
  response: BetaAppReviewSubmissionResponseSchema,
})

export const getV1BuildsIdBetaBuildLocalizationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaBuildLocalizations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['build', 'locale', 'whatsNew'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BetaBuildLocalizationsResponseSchema,
})

export const getV1BuildsIdBuildBetaDetailHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[buildBetaDetails]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState']),
        ),
      ),
    }),
  ),
  response: BuildBetaDetailResponseSchema,
})

export const getV1BuildsIdDiagnosticSignaturesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'filter[diagnosticType]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('DISK_WRITES')),
      ),
      'fields[diagnosticSignatures]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['diagnosticType', 'logs', 'signature', 'weight'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: DiagnosticSignaturesResponseSchema,
})

export const getV1BuildsIdIconsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[buildIcons]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['iconAsset', 'iconType'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BuildIconsResponseSchema,
})

export const getV1BuildsIdIndividualTestersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[betaTesters]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'apps',
            'betaGroups',
            'builds',
            'email',
            'firstName',
            'inviteType',
            'lastName',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BetaTestersResponseSchema,
})

export const getV1BuildsIdPerfPowerMetricsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'filter[deviceType]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[metricType]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION']),
        ),
      ),
      'filter[platform]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('IOS')),
      ),
    }),
  ),
  response: PerfPowerMetricsResponseSchema,
})

export const getV1BuildsIdPreReleaseVersionHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[preReleaseVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
      ),
    }),
  ),
  response: PrereleaseVersionResponseSchema,
})

export const getV1BuildsIdRelationshipsAppEncryptionDeclarationHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: BuildAppEncryptionDeclarationLinkageResponseSchema,
})

export const patchV1BuildsIdRelationshipsAppEncryptionDeclarationHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BuildAppEncryptionDeclarationLinkageRequestSchema,
})

export const postV1BuildsIdRelationshipsBetaGroupsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BuildBetaGroupsLinkagesRequestSchema,
})

export const deleteV1BuildsIdRelationshipsBetaGroupsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BuildBetaGroupsLinkagesRequestSchema,
})

export const getV1BuildsIdRelationshipsIndividualTestersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BuildIndividualTestersLinkagesResponseSchema,
})

export const postV1BuildsIdRelationshipsIndividualTestersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BuildIndividualTestersLinkagesRequestSchema,
})

export const deleteV1BuildsIdRelationshipsIndividualTestersHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BuildIndividualTestersLinkagesRequestSchema,
})

export const postV1BundleIdCapabilitiesHandler = defineHandler({
  json: BundleIdCapabilityCreateRequestSchema,
  response: BundleIdCapabilityResponseSchema,
})

export const deleteV1BundleIdCapabilitiesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const patchV1BundleIdCapabilitiesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BundleIdCapabilityUpdateRequestSchema,
  response: BundleIdCapabilityResponseSchema,
})

export const getV1BundleIdsHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[identifier]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[name]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[platform]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['IOS', 'MAC_OS'])),
      ),
      'filter[seedId]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[id]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'id',
            '-id',
            'identifier',
            '-identifier',
            'name',
            '-name',
            'platform',
            '-platform',
            'seedId',
            '-seedId',
          ]),
        ),
      ),
      'fields[bundleIds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'bundleIdCapabilities',
            'identifier',
            'name',
            'platform',
            'profiles',
            'seedId',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'bundleIdCapabilities', 'profiles'])),
      ),
      'fields[bundleIdCapabilities]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['bundleId', 'capabilityType', 'settings'])),
      ),
      'fields[profiles]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'bundleId',
            'certificates',
            'createdDate',
            'devices',
            'expirationDate',
            'name',
            'platform',
            'profileContent',
            'profileState',
            'profileType',
            'uuid',
          ]),
        ),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'limit[bundleIdCapabilities]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[profiles]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: BundleIdsResponseSchema,
})

export const postV1BundleIdsHandler = defineHandler({
  json: BundleIdCreateRequestSchema,
  response: BundleIdResponseSchema,
})

export const getV1BundleIdsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[bundleIds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'bundleIdCapabilities',
            'identifier',
            'name',
            'platform',
            'profiles',
            'seedId',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'bundleIdCapabilities', 'profiles'])),
      ),
      'fields[bundleIdCapabilities]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['bundleId', 'capabilityType', 'settings'])),
      ),
      'fields[profiles]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'bundleId',
            'certificates',
            'createdDate',
            'devices',
            'expirationDate',
            'name',
            'platform',
            'profileContent',
            'profileState',
            'profileType',
            'uuid',
          ]),
        ),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'limit[bundleIdCapabilities]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[profiles]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: BundleIdResponseSchema,
})

export const deleteV1BundleIdsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchV1BundleIdsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: BundleIdUpdateRequestSchema,
  response: BundleIdResponseSchema,
})

export const getV1BundleIdsIdAppHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: AppResponseSchema,
})

export const getV1BundleIdsIdBundleIdCapabilitiesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[bundleIdCapabilities]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['bundleId', 'capabilityType', 'settings'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BundleIdCapabilitiesResponseSchema,
})

export const getV1BundleIdsIdProfilesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[profiles]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'bundleId',
            'certificates',
            'createdDate',
            'devices',
            'expirationDate',
            'name',
            'platform',
            'profileContent',
            'profileState',
            'profileType',
            'uuid',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: ProfilesResponseSchema,
})

export const getV1CertificatesHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[certificateType]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'IOS_DEVELOPMENT',
            'IOS_DISTRIBUTION',
            'MAC_APP_DISTRIBUTION',
            'MAC_INSTALLER_DISTRIBUTION',
            'MAC_APP_DEVELOPMENT',
            'DEVELOPER_ID_KEXT',
            'DEVELOPER_ID_APPLICATION',
            'DEVELOPMENT',
            'DISTRIBUTION',
          ]),
        ),
      ),
      'filter[displayName]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[serialNumber]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[id]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'certificateType',
            '-certificateType',
            'displayName',
            '-displayName',
            'id',
            '-id',
            'serialNumber',
            '-serialNumber',
          ]),
        ),
      ),
      'fields[certificates]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'certificateContent',
            'certificateType',
            'csrContent',
            'displayName',
            'expirationDate',
            'name',
            'platform',
            'serialNumber',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: CertificatesResponseSchema,
})

export const postV1CertificatesHandler = defineHandler({
  json: CertificateCreateRequestSchema,
  response: CertificateResponseSchema,
})

export const getV1CertificatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[certificates]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'certificateContent',
            'certificateType',
            'csrContent',
            'displayName',
            'expirationDate',
            'name',
            'platform',
            'serialNumber',
          ]),
        ),
      ),
    }),
  ),
  response: CertificateResponseSchema,
})

export const deleteV1CertificatesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getV1DevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[name]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[platform]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['IOS', 'MAC_OS'])),
      ),
      'filter[status]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ENABLED', 'DISABLED'])),
      ),
      'filter[udid]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[id]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'id',
            '-id',
            'name',
            '-name',
            'platform',
            '-platform',
            'status',
            '-status',
            'udid',
            '-udid',
          ]),
        ),
      ),
      'fields[devices]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: DevicesResponseSchema,
})

export const postV1DevicesHandler = defineHandler({
  json: DeviceCreateRequestSchema,
  response: DeviceResponseSchema,
})

export const getV1DevicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[devices]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
        ),
      ),
    }),
  ),
  response: DeviceResponseSchema,
})

export const patchV1DevicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: DeviceUpdateRequestSchema,
  response: DeviceResponseSchema,
})

export const getV1DiagnosticSignaturesIdLogsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: DiagnosticLogsResponseSchema,
})

export const postV1EndUserLicenseAgreementsHandler = defineHandler({
  json: EndUserLicenseAgreementCreateRequestSchema,
  response: EndUserLicenseAgreementResponseSchema,
})

export const getV1EndUserLicenseAgreementsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[endUserLicenseAgreements]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['agreementText', 'app', 'territories'])),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'territories'])),
      ),
      'fields[territories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('currency')),
      ),
      'limit[territories]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: EndUserLicenseAgreementResponseSchema,
})

export const deleteV1EndUserLicenseAgreementsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const patchV1EndUserLicenseAgreementsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: EndUserLicenseAgreementUpdateRequestSchema,
  response: EndUserLicenseAgreementResponseSchema,
})

export const getV1EndUserLicenseAgreementsIdTerritoriesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[territories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('currency')),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: TerritoriesResponseSchema,
})

export const getV1FinanceReportsHandler = defineHandler({
  query: v.object({
    'filter[regionCode]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    'filter[reportDate]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    'filter[reportType]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['FINANCIAL', 'FINANCE_DETAIL'])),
    ),
    'filter[vendorNumber]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
})

export const getV1GameCenterEnabledVersionsIdCompatibleVersionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'filter[platform]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
      ),
      'filter[versionString]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[app]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[id]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['versionString', '-versionString'])),
      ),
      'fields[gameCenterEnabledVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString']),
        ),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'compatibleVersions'])),
      ),
    }),
  ),
  response: GameCenterEnabledVersionsResponseSchema,
})

export const getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler = defineHandler(
  {
    param: v.object({ id: v.string() }),
    query: v.partial(
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(200),
        ),
      }),
    ),
    response: GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema,
  },
)

export const postV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler =
  defineHandler({
    param: v.object({ id: v.string() }),
    json: GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema,
  })

export const deleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler =
  defineHandler({
    param: v.object({ id: v.string() }),
    json: GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema,
  })

export const patchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler =
  defineHandler({
    param: v.object({ id: v.string() }),
    json: GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema,
  })

export const postV1IdfaDeclarationsHandler = defineHandler({
  json: IdfaDeclarationCreateRequestSchema,
  response: IdfaDeclarationResponseSchema,
})

export const deleteV1IdfaDeclarationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const patchV1IdfaDeclarationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: IdfaDeclarationUpdateRequestSchema,
  response: IdfaDeclarationResponseSchema,
})

export const getV1InAppPurchasesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[inAppPurchases]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('apps')),
      ),
      'limit[apps]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: InAppPurchaseResponseSchema,
})

export const getV1PreReleaseVersionsHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[builds.expired]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[builds.processingState]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
      ),
      'filter[platform]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['IOS', 'MAC_OS', 'TV_OS'])),
      ),
      'filter[version]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[app]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['version', '-version'])),
      ),
      'fields[preReleaseVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'builds'])),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'limit[builds]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: PreReleaseVersionsResponseSchema,
})

export const getV1PreReleaseVersionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[preReleaseVersions]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'builds', 'platform', 'version'])),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['app', 'builds'])),
      ),
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'limit[builds]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: PrereleaseVersionResponseSchema,
})

export const getV1PreReleaseVersionsIdAppHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
    }),
  ),
  response: AppResponseSchema,
})

export const getV1PreReleaseVersionsIdBuildsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[builds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: BuildsResponseSchema,
})

export const getV1ProfilesHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[name]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[profileState]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ACTIVE', 'INVALID'])),
      ),
      'filter[profileType]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'IOS_APP_DEVELOPMENT',
            'IOS_APP_STORE',
            'IOS_APP_ADHOC',
            'IOS_APP_INHOUSE',
            'MAC_APP_DEVELOPMENT',
            'MAC_APP_STORE',
            'MAC_APP_DIRECT',
            'TVOS_APP_DEVELOPMENT',
            'TVOS_APP_STORE',
            'TVOS_APP_ADHOC',
            'TVOS_APP_INHOUSE',
            'MAC_CATALYST_APP_DEVELOPMENT',
            'MAC_CATALYST_APP_STORE',
            'MAC_CATALYST_APP_DIRECT',
          ]),
        ),
      ),
      'filter[id]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'id',
            '-id',
            'name',
            '-name',
            'profileState',
            '-profileState',
            'profileType',
            '-profileType',
          ]),
        ),
      ),
      'fields[profiles]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'bundleId',
            'certificates',
            'createdDate',
            'devices',
            'expirationDate',
            'name',
            'platform',
            'profileContent',
            'profileState',
            'profileType',
            'uuid',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['bundleId', 'certificates', 'devices'])),
      ),
      'fields[certificates]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'certificateContent',
            'certificateType',
            'csrContent',
            'displayName',
            'expirationDate',
            'name',
            'platform',
            'serialNumber',
          ]),
        ),
      ),
      'fields[devices]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
        ),
      ),
      'fields[bundleIds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'bundleIdCapabilities',
            'identifier',
            'name',
            'platform',
            'profiles',
            'seedId',
          ]),
        ),
      ),
      'limit[certificates]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[devices]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: ProfilesResponseSchema,
})

export const postV1ProfilesHandler = defineHandler({
  json: ProfileCreateRequestSchema,
  response: ProfileResponseSchema,
})

export const getV1ProfilesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[profiles]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'bundleId',
            'certificates',
            'createdDate',
            'devices',
            'expirationDate',
            'name',
            'platform',
            'profileContent',
            'profileState',
            'profileType',
            'uuid',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['bundleId', 'certificates', 'devices'])),
      ),
      'fields[certificates]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'certificateContent',
            'certificateType',
            'csrContent',
            'displayName',
            'expirationDate',
            'name',
            'platform',
            'serialNumber',
          ]),
        ),
      ),
      'fields[devices]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
        ),
      ),
      'fields[bundleIds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'bundleIdCapabilities',
            'identifier',
            'name',
            'platform',
            'profiles',
            'seedId',
          ]),
        ),
      ),
      'limit[certificates]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      'limit[devices]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: ProfileResponseSchema,
})

export const deleteV1ProfilesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getV1ProfilesIdBundleIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[bundleIds]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'app',
            'bundleIdCapabilities',
            'identifier',
            'name',
            'platform',
            'profiles',
            'seedId',
          ]),
        ),
      ),
    }),
  ),
  response: BundleIdResponseSchema,
})

export const getV1ProfilesIdCertificatesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[certificates]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'certificateContent',
            'certificateType',
            'csrContent',
            'displayName',
            'expirationDate',
            'name',
            'platform',
            'serialNumber',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: CertificatesResponseSchema,
})

export const getV1ProfilesIdDevicesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[devices]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: DevicesResponseSchema,
})

export const postV1RoutingAppCoveragesHandler = defineHandler({
  json: RoutingAppCoverageCreateRequestSchema,
  response: RoutingAppCoverageResponseSchema,
})

export const getV1RoutingAppCoveragesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[routingAppCoverages]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'appStoreVersion',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('appStoreVersion')),
      ),
    }),
  ),
  response: RoutingAppCoverageResponseSchema,
})

export const deleteV1RoutingAppCoveragesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const patchV1RoutingAppCoveragesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: RoutingAppCoverageUpdateRequestSchema,
  response: RoutingAppCoverageResponseSchema,
})

export const getV1SalesReportsHandler = defineHandler({
  query: v.object({
    'filter[frequency]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'])),
    ),
    'filter[reportDate]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    'filter[reportSubType]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.picklist(['SUMMARY', 'DETAILED', 'OPT_IN'])),
    ),
    'filter[reportType]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
          'SALES',
          'PRE_ORDER',
          'NEWSSTAND',
          'SUBSCRIPTION',
          'SUBSCRIPTION_EVENT',
          'SUBSCRIBER',
        ]),
      ),
    ),
    'filter[vendorNumber]': v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    'filter[version]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const getV1TerritoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      'fields[territories]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('currency')),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: TerritoriesResponseSchema,
})

export const getV1UserInvitationsHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[email]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[roles]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'ADMIN',
            'FINANCE',
            'TECHNICAL',
            'ACCOUNT_HOLDER',
            'READ_ONLY',
            'SALES',
            'MARKETING',
            'APP_MANAGER',
            'DEVELOPER',
            'ACCESS_TO_REPORTS',
            'CUSTOMER_SUPPORT',
            'CREATE_APPS',
            'CLOUD_MANAGED_DEVELOPER_ID',
            'CLOUD_MANAGED_APP_DISTRIBUTION',
          ]),
        ),
      ),
      'filter[visibleApps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['email', '-email', 'lastName', '-lastName'])),
      ),
      'fields[userInvitations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'allAppsVisible',
            'email',
            'expirationDate',
            'firstName',
            'lastName',
            'provisioningAllowed',
            'roles',
            'visibleApps',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('visibleApps')),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'limit[visibleApps]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: UserInvitationsResponseSchema,
})

export const postV1UserInvitationsHandler = defineHandler({
  json: UserInvitationCreateRequestSchema,
  response: UserInvitationResponseSchema,
})

export const getV1UserInvitationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[userInvitations]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'allAppsVisible',
            'email',
            'expirationDate',
            'firstName',
            'lastName',
            'provisioningAllowed',
            'roles',
            'visibleApps',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('visibleApps')),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'limit[visibleApps]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: UserInvitationResponseSchema,
})

export const deleteV1UserInvitationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getV1UserInvitationsIdVisibleAppsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: AppsResponseSchema,
})

export const getV1UsersHandler = defineHandler({
  query: v.partial(
    v.object({
      'filter[roles]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'ADMIN',
            'FINANCE',
            'TECHNICAL',
            'ACCOUNT_HOLDER',
            'READ_ONLY',
            'SALES',
            'MARKETING',
            'APP_MANAGER',
            'DEVELOPER',
            'ACCESS_TO_REPORTS',
            'CUSTOMER_SUPPORT',
            'CREATE_APPS',
            'CLOUD_MANAGED_DEVELOPER_ID',
            'CLOUD_MANAGED_APP_DISTRIBUTION',
          ]),
        ),
      ),
      'filter[username]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[visibleApps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      sort: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['lastName', '-lastName', 'username', '-username'])),
      ),
      'fields[users]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'allAppsVisible',
            'firstName',
            'lastName',
            'provisioningAllowed',
            'roles',
            'username',
            'visibleApps',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('visibleApps')),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'limit[visibleApps]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: UsersResponseSchema,
})

export const getV1UsersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[users]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'allAppsVisible',
            'firstName',
            'lastName',
            'provisioningAllowed',
            'roles',
            'username',
            'visibleApps',
          ]),
        ),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('visibleApps')),
      ),
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      'limit[visibleApps]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
    }),
  ),
  response: UserResponseSchema,
})

export const deleteV1UsersIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchV1UsersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UserUpdateRequestSchema,
  response: UserResponseSchema,
})

export const getV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: UserVisibleAppsLinkagesResponseSchema,
})

export const postV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UserVisibleAppsLinkagesRequestSchema,
})

export const deleteV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UserVisibleAppsLinkagesRequestSchema,
})

export const patchV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UserVisibleAppsLinkagesRequestSchema,
})

export const getV1UsersIdVisibleAppsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      'fields[apps]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
    }),
  ),
  response: AppsResponseSchema,
})
