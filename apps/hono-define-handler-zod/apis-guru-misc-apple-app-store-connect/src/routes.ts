import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const KidsAgeBandSchema = z.enum(['FIVE_AND_UNDER', 'SIX_TO_EIGHT', 'NINE_TO_ELEVEN'])

export type KidsAgeBand = z.infer<typeof KidsAgeBandSchema>

export const ResourceLinksSchema = z.object({ self: z.string() })

export type ResourceLinks = z.infer<typeof ResourceLinksSchema>

export const AgeRatingDeclarationSchema = z.object({
  attributes: z
    .object({
      alcoholTobaccoOrDrugUseOrReferences: z
        .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
        .exactOptional(),
      contests: z.enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']).exactOptional(),
      gambling: z.boolean().exactOptional(),
      gamblingAndContests: z.boolean().meta({ deprecated: true }).exactOptional(),
      gamblingSimulated: z
        .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
        .exactOptional(),
      horrorOrFearThemes: z
        .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
        .exactOptional(),
      kidsAgeBand: KidsAgeBandSchema.exactOptional(),
      matureOrSuggestiveThemes: z
        .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
        .exactOptional(),
      medicalOrTreatmentInformation: z
        .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
        .exactOptional(),
      profanityOrCrudeHumor: z
        .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
        .exactOptional(),
      seventeenPlus: z.boolean().exactOptional(),
      sexualContentGraphicAndNudity: z
        .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
        .exactOptional(),
      sexualContentOrNudity: z
        .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
        .exactOptional(),
      unrestrictedWebAccess: z.boolean().exactOptional(),
      violenceCartoonOrFantasy: z
        .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
        .exactOptional(),
      violenceRealistic: z
        .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
        .exactOptional(),
      violenceRealisticProlongedGraphicOrSadistic: z
        .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
        .exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('ageRatingDeclarations'),
})

export type AgeRatingDeclaration = z.infer<typeof AgeRatingDeclarationSchema>

export const DocumentLinksSchema = z.object({ self: z.string() })

export type DocumentLinks = z.infer<typeof DocumentLinksSchema>

export const AgeRatingDeclarationResponseSchema = z.object({
  data: AgeRatingDeclarationSchema,
  links: DocumentLinksSchema,
})

export type AgeRatingDeclarationResponse = z.infer<typeof AgeRatingDeclarationResponseSchema>

export const AgeRatingDeclarationUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        alcoholTobaccoOrDrugUseOrReferences: z
          .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
          .exactOptional(),
        contests: z.enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']).exactOptional(),
        gambling: z.boolean().exactOptional(),
        gamblingAndContests: z.boolean().meta({ deprecated: true }).exactOptional(),
        gamblingSimulated: z
          .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
          .exactOptional(),
        horrorOrFearThemes: z
          .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
          .exactOptional(),
        kidsAgeBand: KidsAgeBandSchema.exactOptional(),
        matureOrSuggestiveThemes: z
          .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
          .exactOptional(),
        medicalOrTreatmentInformation: z
          .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
          .exactOptional(),
        profanityOrCrudeHumor: z
          .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
          .exactOptional(),
        seventeenPlus: z.boolean().exactOptional(),
        sexualContentGraphicAndNudity: z
          .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
          .exactOptional(),
        sexualContentOrNudity: z
          .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
          .exactOptional(),
        unrestrictedWebAccess: z.boolean().exactOptional(),
        violenceCartoonOrFantasy: z
          .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
          .exactOptional(),
        violenceRealistic: z
          .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
          .exactOptional(),
        violenceRealisticProlongedGraphicOrSadistic: z
          .enum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'])
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    type: z.literal('ageRatingDeclarations'),
  }),
})

export type AgeRatingDeclarationUpdateRequest = z.infer<
  typeof AgeRatingDeclarationUpdateRequestSchema
>

export const PagingInformationSchema = z.object({
  paging: z.object({ limit: z.int(), total: z.int() }),
})

export type PagingInformation = z.infer<typeof PagingInformationSchema>

export const AppSchema = z.object({
  attributes: z
    .object({
      availableInNewTerritories: z.boolean().exactOptional(),
      bundleId: z.string().exactOptional(),
      contentRightsDeclaration: z
        .enum(['DOES_NOT_USE_THIRD_PARTY_CONTENT', 'USES_THIRD_PARTY_CONTENT'])
        .exactOptional(),
      isOrEverWasMadeForKids: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
      primaryLocale: z.string().exactOptional(),
      sku: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appInfos: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('appInfos') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      appStoreVersions: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appStoreVersions') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      availableTerritories: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('territories') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      betaAppLocalizations: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('betaAppLocalizations') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      betaAppReviewDetail: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('betaAppReviewDetails') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      betaGroups: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('betaGroups') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      betaLicenseAgreement: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('betaLicenseAgreements') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      builds: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('builds') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      endUserLicenseAgreement: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('endUserLicenseAgreements') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      gameCenterEnabledVersions: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      inAppPurchases: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('inAppPurchases') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      preOrder: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appPreOrders') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      preReleaseVersions: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('preReleaseVersions') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      prices: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('appPrices') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('apps'),
})

export type App = z.infer<typeof AppSchema>

export const AppBetaTestersLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
})

export type AppBetaTestersLinkagesRequest = z.infer<typeof AppBetaTestersLinkagesRequestSchema>

export const PlatformSchema = z.enum(['IOS', 'MAC_OS', 'TV_OS'])

export type Platform = z.infer<typeof PlatformSchema>

export const AppCategorySchema = z.object({
  attributes: z.object({ platforms: z.array(PlatformSchema).exactOptional() }).exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      parent: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      subcategories: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appCategories') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appCategories'),
})

export type AppCategory = z.infer<typeof AppCategorySchema>

export const PagedDocumentLinksSchema = z.object({
  first: z.string().exactOptional(),
  next: z.string().exactOptional(),
  self: z.string(),
})

export type PagedDocumentLinks = z.infer<typeof PagedDocumentLinksSchema>

export const AppCategoriesResponseSchema = z.object({
  data: z.array(AppCategorySchema),
  included: z.array(z.xor([AppCategorySchema, AppCategorySchema])).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppCategoriesResponse = z.infer<typeof AppCategoriesResponseSchema>

export const AppCategoryResponseSchema = z.object({
  data: AppCategorySchema,
  included: z.array(z.xor([AppCategorySchema, AppCategorySchema])).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppCategoryResponse = z.infer<typeof AppCategoryResponseSchema>

export const AppEncryptionDeclarationStateSchema = z.enum([
  'IN_REVIEW',
  'APPROVED',
  'REJECTED',
  'INVALID',
  'EXPIRED',
])

export type AppEncryptionDeclarationState = z.infer<typeof AppEncryptionDeclarationStateSchema>

export const AppEncryptionDeclarationSchema = z.object({
  attributes: z
    .object({
      appEncryptionDeclarationState: AppEncryptionDeclarationStateSchema.exactOptional(),
      availableOnFrenchStore: z.boolean().exactOptional(),
      codeValue: z.string().exactOptional(),
      containsProprietaryCryptography: z.boolean().exactOptional(),
      containsThirdPartyCryptography: z.boolean().exactOptional(),
      documentName: z.string().exactOptional(),
      documentType: z.string().exactOptional(),
      documentUrl: z.string().exactOptional(),
      exempt: z.boolean().exactOptional(),
      platform: PlatformSchema.exactOptional(),
      uploadedDate: z.iso.datetime({ offset: true }).exactOptional(),
      usesEncryption: z.boolean().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appEncryptionDeclarations'),
})

export type AppEncryptionDeclaration = z.infer<typeof AppEncryptionDeclarationSchema>

export const AppEncryptionDeclarationBuildsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
})

export type AppEncryptionDeclarationBuildsLinkagesRequest = z.infer<
  typeof AppEncryptionDeclarationBuildsLinkagesRequestSchema
>

export const AppEncryptionDeclarationResponseSchema = z.object({
  data: AppEncryptionDeclarationSchema,
  included: z.array(AppSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppEncryptionDeclarationResponse = z.infer<
  typeof AppEncryptionDeclarationResponseSchema
>

export const AppEncryptionDeclarationsResponseSchema = z.object({
  data: z.array(AppEncryptionDeclarationSchema),
  included: z.array(AppSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppEncryptionDeclarationsResponse = z.infer<
  typeof AppEncryptionDeclarationsResponseSchema
>

export const AppStoreAgeRatingSchema = z.enum([
  'FOUR_PLUS',
  'NINE_PLUS',
  'TWELVE_PLUS',
  'SEVENTEEN_PLUS',
])

export type AppStoreAgeRating = z.infer<typeof AppStoreAgeRatingSchema>

export const AppStoreVersionStateSchema = z.enum([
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

export type AppStoreVersionState = z.infer<typeof AppStoreVersionStateSchema>

export const BrazilAgeRatingSchema = z.enum([
  'L',
  'TEN',
  'TWELVE',
  'FOURTEEN',
  'SIXTEEN',
  'EIGHTEEN',
])

export type BrazilAgeRating = z.infer<typeof BrazilAgeRatingSchema>

export const AppInfoSchema = z.object({
  attributes: z
    .object({
      appStoreAgeRating: AppStoreAgeRatingSchema.exactOptional(),
      appStoreState: AppStoreVersionStateSchema.exactOptional(),
      brazilAgeRating: BrazilAgeRatingSchema.exactOptional(),
      kidsAgeBand: KidsAgeBandSchema.exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      ageRatingDeclaration: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('ageRatingDeclarations') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      appInfoLocalizations: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appInfoLocalizations') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      primaryCategory: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      primarySubcategoryOne: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      primarySubcategoryTwo: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      secondaryCategory: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      secondarySubcategoryOne: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      secondarySubcategoryTwo: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appInfos'),
})

export type AppInfo = z.infer<typeof AppInfoSchema>

export const AppInfoLocalizationSchema = z.object({
  attributes: z
    .object({
      locale: z.string().exactOptional(),
      name: z.string().exactOptional(),
      privacyPolicyText: z.string().exactOptional(),
      privacyPolicyUrl: z.string().exactOptional(),
      subtitle: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appInfo: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appInfos') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appInfoLocalizations'),
})

export type AppInfoLocalization = z.infer<typeof AppInfoLocalizationSchema>

export const AppInfoLocalizationCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      locale: z.string(),
      name: z.string().exactOptional(),
      privacyPolicyText: z.string().exactOptional(),
      privacyPolicyUrl: z.string().exactOptional(),
      subtitle: z.string().exactOptional(),
    }),
    relationships: z.object({
      appInfo: z.object({ data: z.object({ id: z.string(), type: z.literal('appInfos') }) }),
    }),
    type: z.literal('appInfoLocalizations'),
  }),
})

export type AppInfoLocalizationCreateRequest = z.infer<
  typeof AppInfoLocalizationCreateRequestSchema
>

export const AppInfoLocalizationResponseSchema = z.object({
  data: AppInfoLocalizationSchema,
  links: DocumentLinksSchema,
})

export type AppInfoLocalizationResponse = z.infer<typeof AppInfoLocalizationResponseSchema>

export const AppInfoLocalizationUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        name: z.string().exactOptional(),
        privacyPolicyText: z.string().exactOptional(),
        privacyPolicyUrl: z.string().exactOptional(),
        subtitle: z.string().exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    type: z.literal('appInfoLocalizations'),
  }),
})

export type AppInfoLocalizationUpdateRequest = z.infer<
  typeof AppInfoLocalizationUpdateRequestSchema
>

export const AppInfoLocalizationsResponseSchema = z.object({
  data: z.array(AppInfoLocalizationSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppInfoLocalizationsResponse = z.infer<typeof AppInfoLocalizationsResponseSchema>

export const AppInfoResponseSchema = z.object({
  data: AppInfoSchema,
  included: z
    .array(
      z.xor([
        AppInfoLocalizationSchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
      ]),
    )
    .exactOptional(),
  links: DocumentLinksSchema,
})

export type AppInfoResponse = z.infer<typeof AppInfoResponseSchema>

export const AppInfoUpdateRequestSchema = z.object({
  data: z.object({
    id: z.string(),
    relationships: z
      .object({
        primaryCategory: z
          .object({
            data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          })
          .exactOptional(),
        primarySubcategoryOne: z
          .object({
            data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          })
          .exactOptional(),
        primarySubcategoryTwo: z
          .object({
            data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          })
          .exactOptional(),
        secondaryCategory: z
          .object({
            data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          })
          .exactOptional(),
        secondarySubcategoryOne: z
          .object({
            data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          })
          .exactOptional(),
        secondarySubcategoryTwo: z
          .object({
            data: z.object({ id: z.string(), type: z.literal('appCategories') }).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('appInfos'),
  }),
})

export type AppInfoUpdateRequest = z.infer<typeof AppInfoUpdateRequestSchema>

export const AppInfosResponseSchema = z.object({
  data: z.array(AppInfoSchema),
  included: z
    .array(
      z.xor([
        AppInfoLocalizationSchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
        AppCategorySchema,
      ]),
    )
    .exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppInfosResponse = z.infer<typeof AppInfosResponseSchema>

export const AppMediaStateErrorSchema = z.object({
  code: z.string().exactOptional(),
  description: z.string().exactOptional(),
})

export type AppMediaStateError = z.infer<typeof AppMediaStateErrorSchema>

export const AppMediaAssetStateSchema = z.object({
  errors: z.array(AppMediaStateErrorSchema).exactOptional(),
  state: z.enum(['AWAITING_UPLOAD', 'UPLOAD_COMPLETE', 'COMPLETE', 'FAILED']).exactOptional(),
  warnings: z.array(AppMediaStateErrorSchema).exactOptional(),
})

export type AppMediaAssetState = z.infer<typeof AppMediaAssetStateSchema>

export const AppPreOrderSchema = z.object({
  attributes: z
    .object({
      appReleaseDate: z.iso.date().exactOptional(),
      preOrderAvailableDate: z.iso.date().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appPreOrders'),
})

export type AppPreOrder = z.infer<typeof AppPreOrderSchema>

export const AppPreOrderCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ appReleaseDate: z.iso.date().exactOptional() }).exactOptional(),
    relationships: z.object({
      app: z.object({ data: z.object({ id: z.string(), type: z.literal('apps') }) }),
    }),
    type: z.literal('appPreOrders'),
  }),
})

export type AppPreOrderCreateRequest = z.infer<typeof AppPreOrderCreateRequestSchema>

export const AppPreOrderResponseSchema = z.object({
  data: AppPreOrderSchema,
  links: DocumentLinksSchema,
})

export type AppPreOrderResponse = z.infer<typeof AppPreOrderResponseSchema>

export const AppPreOrderUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ appReleaseDate: z.iso.date().exactOptional() }).exactOptional(),
    id: z.string(),
    type: z.literal('appPreOrders'),
  }),
})

export type AppPreOrderUpdateRequest = z.infer<typeof AppPreOrderUpdateRequestSchema>

export const ImageAssetSchema = z.object({
  height: z.int().exactOptional(),
  templateUrl: z.string().exactOptional(),
  width: z.int().exactOptional(),
})

export type ImageAsset = z.infer<typeof ImageAssetSchema>

export const UploadOperationHeaderSchema = z.object({
  name: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type UploadOperationHeader = z.infer<typeof UploadOperationHeaderSchema>

export const UploadOperationSchema = z.object({
  length: z.int().exactOptional(),
  method: z.string().exactOptional(),
  offset: z.int().exactOptional(),
  requestHeaders: z.array(UploadOperationHeaderSchema).exactOptional(),
  url: z.string().exactOptional(),
})

export type UploadOperation = z.infer<typeof UploadOperationSchema>

export const AppPreviewSchema = z.object({
  attributes: z
    .object({
      assetDeliveryState: AppMediaAssetStateSchema.exactOptional(),
      fileName: z.string().exactOptional(),
      fileSize: z.int().exactOptional(),
      mimeType: z.string().exactOptional(),
      previewFrameTimeCode: z.string().exactOptional(),
      previewImage: ImageAssetSchema.exactOptional(),
      sourceFileChecksum: z.string().exactOptional(),
      uploadOperations: z.array(UploadOperationSchema).exactOptional(),
      videoUrl: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appPreviewSet: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appPreviewSets') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appPreviews'),
})

export type AppPreview = z.infer<typeof AppPreviewSchema>

export const AppPreviewCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      fileName: z.string(),
      fileSize: z.int(),
      mimeType: z.string().exactOptional(),
      previewFrameTimeCode: z.string().exactOptional(),
    }),
    relationships: z.object({
      appPreviewSet: z.object({
        data: z.object({ id: z.string(), type: z.literal('appPreviewSets') }),
      }),
    }),
    type: z.literal('appPreviews'),
  }),
})

export type AppPreviewCreateRequest = z.infer<typeof AppPreviewCreateRequestSchema>

export const AppPreviewResponseSchema = z.object({
  data: AppPreviewSchema,
  links: DocumentLinksSchema,
})

export type AppPreviewResponse = z.infer<typeof AppPreviewResponseSchema>

export const PreviewTypeSchema = z.enum([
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

export type PreviewType = z.infer<typeof PreviewTypeSchema>

export const AppPreviewSetSchema = z.object({
  attributes: z.object({ previewType: PreviewTypeSchema.exactOptional() }).exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appPreviews: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appPreviews') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      appStoreVersionLocalization: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('appStoreVersionLocalizations') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appPreviewSets'),
})

export type AppPreviewSet = z.infer<typeof AppPreviewSetSchema>

export const AppPreviewSetAppPreviewsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('appPreviews') })),
})

export type AppPreviewSetAppPreviewsLinkagesRequest = z.infer<
  typeof AppPreviewSetAppPreviewsLinkagesRequestSchema
>

export const AppPreviewSetAppPreviewsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('appPreviews') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppPreviewSetAppPreviewsLinkagesResponse = z.infer<
  typeof AppPreviewSetAppPreviewsLinkagesResponseSchema
>

export const AppPreviewSetCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ previewType: PreviewTypeSchema }),
    relationships: z.object({
      appStoreVersionLocalization: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersionLocalizations') }),
      }),
    }),
    type: z.literal('appPreviewSets'),
  }),
})

export type AppPreviewSetCreateRequest = z.infer<typeof AppPreviewSetCreateRequestSchema>

export const AppPreviewSetResponseSchema = z.object({
  data: AppPreviewSetSchema,
  included: z.array(AppPreviewSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppPreviewSetResponse = z.infer<typeof AppPreviewSetResponseSchema>

export const AppPreviewSetsResponseSchema = z.object({
  data: z.array(AppPreviewSetSchema),
  included: z.array(AppPreviewSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppPreviewSetsResponse = z.infer<typeof AppPreviewSetsResponseSchema>

export const AppPreviewUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        previewFrameTimeCode: z.string().exactOptional(),
        sourceFileChecksum: z.string().exactOptional(),
        uploaded: z.boolean().exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    type: z.literal('appPreviews'),
  }),
})

export type AppPreviewUpdateRequest = z.infer<typeof AppPreviewUpdateRequestSchema>

export const AppPreviewsResponseSchema = z.object({
  data: z.array(AppPreviewSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppPreviewsResponse = z.infer<typeof AppPreviewsResponseSchema>

export const AppPriceSchema = z.object({
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      priceTier: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appPriceTiers') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appPrices'),
})

export type AppPrice = z.infer<typeof AppPriceSchema>

export const AppPricePointSchema = z.object({
  attributes: z
    .object({ customerPrice: z.string().exactOptional(), proceeds: z.string().exactOptional() })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      priceTier: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appPriceTiers') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      territory: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('territories') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appPricePoints'),
})

export type AppPricePoint = z.infer<typeof AppPricePointSchema>

export const TerritorySchema = z.object({
  attributes: z.object({ currency: z.string().exactOptional() }).exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('territories'),
})

export type Territory = z.infer<typeof TerritorySchema>

export const AppPricePointResponseSchema = z.object({
  data: AppPricePointSchema,
  included: z.array(TerritorySchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppPricePointResponse = z.infer<typeof AppPricePointResponseSchema>

export const AppPricePointsResponseSchema = z.object({
  data: z.array(AppPricePointSchema),
  included: z.array(TerritorySchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppPricePointsResponse = z.infer<typeof AppPricePointsResponseSchema>

export const AppPriceResponseSchema = z.object({ data: AppPriceSchema, links: DocumentLinksSchema })

export type AppPriceResponse = z.infer<typeof AppPriceResponseSchema>

export const AppPriceTierSchema = z.object({
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      pricePoints: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appPricePoints') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appPriceTiers'),
})

export type AppPriceTier = z.infer<typeof AppPriceTierSchema>

export const AppPriceTierResponseSchema = z.object({
  data: AppPriceTierSchema,
  included: z.array(AppPricePointSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppPriceTierResponse = z.infer<typeof AppPriceTierResponseSchema>

export const AppPriceTiersResponseSchema = z.object({
  data: z.array(AppPriceTierSchema),
  included: z.array(AppPricePointSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppPriceTiersResponse = z.infer<typeof AppPriceTiersResponseSchema>

export const AppPricesResponseSchema = z.object({
  data: z.array(AppPriceSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppPricesResponse = z.infer<typeof AppPricesResponseSchema>

export const BetaGroupSchema = z.object({
  attributes: z
    .object({
      createdDate: z.iso.datetime({ offset: true }).exactOptional(),
      feedbackEnabled: z.boolean().exactOptional(),
      isInternalGroup: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
      publicLink: z.string().exactOptional(),
      publicLinkEnabled: z.boolean().exactOptional(),
      publicLinkId: z.string().exactOptional(),
      publicLinkLimit: z.int().exactOptional(),
      publicLinkLimitEnabled: z.boolean().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      betaTesters: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('betaTesters') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      builds: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('builds') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('betaGroups'),
})

export type BetaGroup = z.infer<typeof BetaGroupSchema>

export const AppStoreVersionSchema = z.object({
  attributes: z
    .object({
      appStoreState: AppStoreVersionStateSchema.exactOptional(),
      copyright: z.string().exactOptional(),
      createdDate: z.iso.datetime({ offset: true }).exactOptional(),
      downloadable: z.boolean().exactOptional(),
      earliestReleaseDate: z.iso.datetime({ offset: true }).exactOptional(),
      platform: PlatformSchema.exactOptional(),
      releaseType: z.enum(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED']).exactOptional(),
      usesIdfa: z.boolean().exactOptional(),
      versionString: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      ageRatingDeclaration: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('ageRatingDeclarations') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .meta({ deprecated: true })
        .exactOptional(),
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      appStoreReviewDetail: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('appStoreReviewDetails') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      appStoreVersionLocalizations: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appStoreVersionLocalizations') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      appStoreVersionPhasedRelease: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('appStoreVersionPhasedReleases') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      appStoreVersionSubmission: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('appStoreVersionSubmissions') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      build: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('builds') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      idfaDeclaration: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('idfaDeclarations') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      routingAppCoverage: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('routingAppCoverages') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appStoreVersions'),
})

export type AppStoreVersion = z.infer<typeof AppStoreVersionSchema>

export const PrereleaseVersionSchema = z.object({
  attributes: z
    .object({ platform: PlatformSchema.exactOptional(), version: z.string().exactOptional() })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      builds: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('builds') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('preReleaseVersions'),
})

export type PrereleaseVersion = z.infer<typeof PrereleaseVersionSchema>

export const BetaAppLocalizationSchema = z.object({
  attributes: z
    .object({
      description: z.string().exactOptional(),
      feedbackEmail: z.string().exactOptional(),
      locale: z.string().exactOptional(),
      marketingUrl: z.string().exactOptional(),
      privacyPolicyUrl: z.string().exactOptional(),
      tvOsPrivacyPolicy: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('betaAppLocalizations'),
})

export type BetaAppLocalization = z.infer<typeof BetaAppLocalizationSchema>

export const BuildSchema = z.object({
  attributes: z
    .object({
      expirationDate: z.iso.datetime({ offset: true }).exactOptional(),
      expired: z.boolean().exactOptional(),
      iconAssetToken: ImageAssetSchema.exactOptional(),
      minOsVersion: z.string().exactOptional(),
      processingState: z.enum(['PROCESSING', 'FAILED', 'INVALID', 'VALID']).exactOptional(),
      uploadedDate: z.iso.datetime({ offset: true }).exactOptional(),
      usesNonExemptEncryption: z.boolean().exactOptional(),
      version: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      appEncryptionDeclaration: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('appEncryptionDeclarations') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      appStoreVersion: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      betaAppReviewSubmission: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('betaAppReviewSubmissions') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      betaBuildLocalizations: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('betaBuildLocalizations') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      buildBetaDetail: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('buildBetaDetails') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      icons: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('buildIcons') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      individualTesters: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('betaTesters') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      preReleaseVersion: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('preReleaseVersions') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('builds'),
})

export type Build = z.infer<typeof BuildSchema>

export const BetaLicenseAgreementSchema = z.object({
  attributes: z.object({ agreementText: z.string().exactOptional() }).exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('betaLicenseAgreements'),
})

export type BetaLicenseAgreement = z.infer<typeof BetaLicenseAgreementSchema>

export const BetaAppReviewDetailSchema = z.object({
  attributes: z
    .object({
      contactEmail: z.string().exactOptional(),
      contactFirstName: z.string().exactOptional(),
      contactLastName: z.string().exactOptional(),
      contactPhone: z.string().exactOptional(),
      demoAccountName: z.string().exactOptional(),
      demoAccountPassword: z.string().exactOptional(),
      demoAccountRequired: z.boolean().exactOptional(),
      notes: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('betaAppReviewDetails'),
})

export type BetaAppReviewDetail = z.infer<typeof BetaAppReviewDetailSchema>

export const EndUserLicenseAgreementSchema = z.object({
  attributes: z.object({ agreementText: z.string().exactOptional() }).exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      territories: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('territories') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('endUserLicenseAgreements'),
})

export type EndUserLicenseAgreement = z.infer<typeof EndUserLicenseAgreementSchema>

export const InAppPurchaseSchema = z.object({
  attributes: z
    .object({
      inAppPurchaseType: z
        .enum([
          'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
          'NON_CONSUMABLE',
          'CONSUMABLE',
          'NON_RENEWING_SUBSCRIPTION',
          'FREE_SUBSCRIPTION',
        ])
        .exactOptional(),
      productId: z.string().exactOptional(),
      referenceName: z.string().exactOptional(),
      state: z
        .enum([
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
        ])
        .exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      apps: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('apps') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('inAppPurchases'),
})

export type InAppPurchase = z.infer<typeof InAppPurchaseSchema>

export const GameCenterEnabledVersionSchema = z.object({
  attributes: z
    .object({
      iconAsset: ImageAssetSchema.exactOptional(),
      platform: PlatformSchema.exactOptional(),
      versionString: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      compatibleVersions: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('gameCenterEnabledVersions'),
})

export type GameCenterEnabledVersion = z.infer<typeof GameCenterEnabledVersionSchema>

export const PerfPowerMetricSchema = z.object({
  attributes: z
    .object({
      deviceType: z.string().exactOptional(),
      metricType: z
        .enum(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION'])
        .exactOptional(),
      platform: z.literal('IOS').exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('perfPowerMetrics'),
})

export type PerfPowerMetric = z.infer<typeof PerfPowerMetricSchema>

export const AppResponseSchema = z.object({
  data: AppSchema,
  included: z
    .array(
      z.xor([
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
    )
    .exactOptional(),
  links: DocumentLinksSchema,
})

export type AppResponse = z.infer<typeof AppResponseSchema>

export const AppScreenshotSchema = z.object({
  attributes: z
    .object({
      assetDeliveryState: AppMediaAssetStateSchema.exactOptional(),
      assetToken: z.string().exactOptional(),
      assetType: z.string().exactOptional(),
      fileName: z.string().exactOptional(),
      fileSize: z.int().exactOptional(),
      imageAsset: ImageAssetSchema.exactOptional(),
      sourceFileChecksum: z.string().exactOptional(),
      uploadOperations: z.array(UploadOperationSchema).exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appScreenshotSet: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appScreenshotSets') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appScreenshots'),
})

export type AppScreenshot = z.infer<typeof AppScreenshotSchema>

export const AppScreenshotCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ fileName: z.string(), fileSize: z.int() }),
    relationships: z.object({
      appScreenshotSet: z.object({
        data: z.object({ id: z.string(), type: z.literal('appScreenshotSets') }),
      }),
    }),
    type: z.literal('appScreenshots'),
  }),
})

export type AppScreenshotCreateRequest = z.infer<typeof AppScreenshotCreateRequestSchema>

export const AppScreenshotResponseSchema = z.object({
  data: AppScreenshotSchema,
  links: DocumentLinksSchema,
})

export type AppScreenshotResponse = z.infer<typeof AppScreenshotResponseSchema>

export const ScreenshotDisplayTypeSchema = z.enum([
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

export type ScreenshotDisplayType = z.infer<typeof ScreenshotDisplayTypeSchema>

export const AppScreenshotSetSchema = z.object({
  attributes: z
    .object({ screenshotDisplayType: ScreenshotDisplayTypeSchema.exactOptional() })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appScreenshots: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appScreenshots') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      appStoreVersionLocalization: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('appStoreVersionLocalizations') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appScreenshotSets'),
})

export type AppScreenshotSet = z.infer<typeof AppScreenshotSetSchema>

export const AppScreenshotSetAppScreenshotsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('appScreenshots') })),
})

export type AppScreenshotSetAppScreenshotsLinkagesRequest = z.infer<
  typeof AppScreenshotSetAppScreenshotsLinkagesRequestSchema
>

export const AppScreenshotSetAppScreenshotsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('appScreenshots') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppScreenshotSetAppScreenshotsLinkagesResponse = z.infer<
  typeof AppScreenshotSetAppScreenshotsLinkagesResponseSchema
>

export const AppScreenshotSetCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ screenshotDisplayType: ScreenshotDisplayTypeSchema }),
    relationships: z.object({
      appStoreVersionLocalization: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersionLocalizations') }),
      }),
    }),
    type: z.literal('appScreenshotSets'),
  }),
})

export type AppScreenshotSetCreateRequest = z.infer<typeof AppScreenshotSetCreateRequestSchema>

export const AppScreenshotSetResponseSchema = z.object({
  data: AppScreenshotSetSchema,
  included: z.array(AppScreenshotSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppScreenshotSetResponse = z.infer<typeof AppScreenshotSetResponseSchema>

export const AppScreenshotSetsResponseSchema = z.object({
  data: z.array(AppScreenshotSetSchema),
  included: z.array(AppScreenshotSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppScreenshotSetsResponse = z.infer<typeof AppScreenshotSetsResponseSchema>

export const AppScreenshotUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        sourceFileChecksum: z.string().exactOptional(),
        uploaded: z.boolean().exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    type: z.literal('appScreenshots'),
  }),
})

export type AppScreenshotUpdateRequest = z.infer<typeof AppScreenshotUpdateRequestSchema>

export const AppScreenshotsResponseSchema = z.object({
  data: z.array(AppScreenshotSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppScreenshotsResponse = z.infer<typeof AppScreenshotsResponseSchema>

export const AppStoreReviewAttachmentSchema = z.object({
  attributes: z
    .object({
      assetDeliveryState: AppMediaAssetStateSchema.exactOptional(),
      fileName: z.string().exactOptional(),
      fileSize: z.int().exactOptional(),
      sourceFileChecksum: z.string().exactOptional(),
      uploadOperations: z.array(UploadOperationSchema).exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appStoreReviewDetail: z
        .object({
          data: z
            .object({ id: z.string(), type: z.literal('appStoreReviewDetails') })
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appStoreReviewAttachments'),
})

export type AppStoreReviewAttachment = z.infer<typeof AppStoreReviewAttachmentSchema>

export const AppStoreReviewAttachmentCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ fileName: z.string(), fileSize: z.int() }),
    relationships: z.object({
      appStoreReviewDetail: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreReviewDetails') }),
      }),
    }),
    type: z.literal('appStoreReviewAttachments'),
  }),
})

export type AppStoreReviewAttachmentCreateRequest = z.infer<
  typeof AppStoreReviewAttachmentCreateRequestSchema
>

export const AppStoreReviewAttachmentResponseSchema = z.object({
  data: AppStoreReviewAttachmentSchema,
  links: DocumentLinksSchema,
})

export type AppStoreReviewAttachmentResponse = z.infer<
  typeof AppStoreReviewAttachmentResponseSchema
>

export const AppStoreReviewAttachmentUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        sourceFileChecksum: z.string().exactOptional(),
        uploaded: z.boolean().exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    type: z.literal('appStoreReviewAttachments'),
  }),
})

export type AppStoreReviewAttachmentUpdateRequest = z.infer<
  typeof AppStoreReviewAttachmentUpdateRequestSchema
>

export const AppStoreReviewAttachmentsResponseSchema = z.object({
  data: z.array(AppStoreReviewAttachmentSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppStoreReviewAttachmentsResponse = z.infer<
  typeof AppStoreReviewAttachmentsResponseSchema
>

export const AppStoreReviewDetailSchema = z.object({
  attributes: z
    .object({
      contactEmail: z.string().exactOptional(),
      contactFirstName: z.string().exactOptional(),
      contactLastName: z.string().exactOptional(),
      contactPhone: z.string().exactOptional(),
      demoAccountName: z.string().exactOptional(),
      demoAccountPassword: z.string().exactOptional(),
      demoAccountRequired: z.boolean().exactOptional(),
      notes: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appStoreReviewAttachments: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appStoreReviewAttachments') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      appStoreVersion: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appStoreReviewDetails'),
})

export type AppStoreReviewDetail = z.infer<typeof AppStoreReviewDetailSchema>

export const AppStoreReviewDetailCreateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        contactEmail: z.string().exactOptional(),
        contactFirstName: z.string().exactOptional(),
        contactLastName: z.string().exactOptional(),
        contactPhone: z.string().exactOptional(),
        demoAccountName: z.string().exactOptional(),
        demoAccountPassword: z.string().exactOptional(),
        demoAccountRequired: z.boolean().exactOptional(),
        notes: z.string().exactOptional(),
      })
      .exactOptional(),
    relationships: z.object({
      appStoreVersion: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }),
      }),
    }),
    type: z.literal('appStoreReviewDetails'),
  }),
})

export type AppStoreReviewDetailCreateRequest = z.infer<
  typeof AppStoreReviewDetailCreateRequestSchema
>

export const AppStoreReviewDetailResponseSchema = z.object({
  data: AppStoreReviewDetailSchema,
  included: z.array(AppStoreReviewAttachmentSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppStoreReviewDetailResponse = z.infer<typeof AppStoreReviewDetailResponseSchema>

export const AppStoreReviewDetailUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        contactEmail: z.string().exactOptional(),
        contactFirstName: z.string().exactOptional(),
        contactLastName: z.string().exactOptional(),
        contactPhone: z.string().exactOptional(),
        demoAccountName: z.string().exactOptional(),
        demoAccountPassword: z.string().exactOptional(),
        demoAccountRequired: z.boolean().exactOptional(),
        notes: z.string().exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    type: z.literal('appStoreReviewDetails'),
  }),
})

export type AppStoreReviewDetailUpdateRequest = z.infer<
  typeof AppStoreReviewDetailUpdateRequestSchema
>

export const AppStoreVersionBuildLinkageRequestSchema = z.object({
  data: z.object({ id: z.string(), type: z.literal('builds') }),
})

export type AppStoreVersionBuildLinkageRequest = z.infer<
  typeof AppStoreVersionBuildLinkageRequestSchema
>

export const AppStoreVersionBuildLinkageResponseSchema = z.object({
  data: z.object({ id: z.string(), type: z.literal('builds') }),
  links: DocumentLinksSchema,
})

export type AppStoreVersionBuildLinkageResponse = z.infer<
  typeof AppStoreVersionBuildLinkageResponseSchema
>

export const AppStoreVersionCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      copyright: z.string().exactOptional(),
      earliestReleaseDate: z.iso.datetime({ offset: true }).exactOptional(),
      platform: PlatformSchema,
      releaseType: z.enum(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED']).exactOptional(),
      usesIdfa: z.boolean().exactOptional(),
      versionString: z.string(),
    }),
    relationships: z.object({
      app: z.object({ data: z.object({ id: z.string(), type: z.literal('apps') }) }),
      build: z
        .object({ data: z.object({ id: z.string(), type: z.literal('builds') }).exactOptional() })
        .exactOptional(),
    }),
    type: z.literal('appStoreVersions'),
  }),
})

export type AppStoreVersionCreateRequest = z.infer<typeof AppStoreVersionCreateRequestSchema>

export const AppStoreVersionLocalizationSchema = z.object({
  attributes: z
    .object({
      description: z.string().exactOptional(),
      keywords: z.string().exactOptional(),
      locale: z.string().exactOptional(),
      marketingUrl: z.url().exactOptional(),
      promotionalText: z.string().exactOptional(),
      supportUrl: z.url().exactOptional(),
      whatsNew: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appPreviewSets: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appPreviewSets') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      appScreenshotSets: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('appScreenshotSets') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      appStoreVersion: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appStoreVersionLocalizations'),
})

export type AppStoreVersionLocalization = z.infer<typeof AppStoreVersionLocalizationSchema>

export const AppStoreVersionLocalizationCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      description: z.string().exactOptional(),
      keywords: z.string().exactOptional(),
      locale: z.string(),
      marketingUrl: z.url().exactOptional(),
      promotionalText: z.string().exactOptional(),
      supportUrl: z.url().exactOptional(),
      whatsNew: z.string().exactOptional(),
    }),
    relationships: z.object({
      appStoreVersion: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }),
      }),
    }),
    type: z.literal('appStoreVersionLocalizations'),
  }),
})

export type AppStoreVersionLocalizationCreateRequest = z.infer<
  typeof AppStoreVersionLocalizationCreateRequestSchema
>

export const AppStoreVersionLocalizationResponseSchema = z.object({
  data: AppStoreVersionLocalizationSchema,
  included: z.array(z.xor([AppScreenshotSetSchema, AppPreviewSetSchema])).exactOptional(),
  links: DocumentLinksSchema,
})

export type AppStoreVersionLocalizationResponse = z.infer<
  typeof AppStoreVersionLocalizationResponseSchema
>

export const AppStoreVersionLocalizationUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        description: z.string().exactOptional(),
        keywords: z.string().exactOptional(),
        marketingUrl: z.url().exactOptional(),
        promotionalText: z.string().exactOptional(),
        supportUrl: z.url().exactOptional(),
        whatsNew: z.string().exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    type: z.literal('appStoreVersionLocalizations'),
  }),
})

export type AppStoreVersionLocalizationUpdateRequest = z.infer<
  typeof AppStoreVersionLocalizationUpdateRequestSchema
>

export const AppStoreVersionLocalizationsResponseSchema = z.object({
  data: z.array(AppStoreVersionLocalizationSchema),
  included: z.array(z.xor([AppScreenshotSetSchema, AppPreviewSetSchema])).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppStoreVersionLocalizationsResponse = z.infer<
  typeof AppStoreVersionLocalizationsResponseSchema
>

export const PhasedReleaseStateSchema = z.enum(['INACTIVE', 'ACTIVE', 'PAUSED', 'COMPLETE'])

export type PhasedReleaseState = z.infer<typeof PhasedReleaseStateSchema>

export const AppStoreVersionPhasedReleaseSchema = z.object({
  attributes: z
    .object({
      currentDayNumber: z.int().exactOptional(),
      phasedReleaseState: PhasedReleaseStateSchema.exactOptional(),
      startDate: z.iso.datetime({ offset: true }).exactOptional(),
      totalPauseDuration: z.int().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('appStoreVersionPhasedReleases'),
})

export type AppStoreVersionPhasedRelease = z.infer<typeof AppStoreVersionPhasedReleaseSchema>

export const AppStoreVersionPhasedReleaseCreateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({ phasedReleaseState: PhasedReleaseStateSchema.exactOptional() })
      .exactOptional(),
    relationships: z.object({
      appStoreVersion: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }),
      }),
    }),
    type: z.literal('appStoreVersionPhasedReleases'),
  }),
})

export type AppStoreVersionPhasedReleaseCreateRequest = z.infer<
  typeof AppStoreVersionPhasedReleaseCreateRequestSchema
>

export const AppStoreVersionPhasedReleaseResponseSchema = z.object({
  data: AppStoreVersionPhasedReleaseSchema,
  links: DocumentLinksSchema,
})

export type AppStoreVersionPhasedReleaseResponse = z.infer<
  typeof AppStoreVersionPhasedReleaseResponseSchema
>

export const AppStoreVersionPhasedReleaseUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({ phasedReleaseState: PhasedReleaseStateSchema.exactOptional() })
      .exactOptional(),
    id: z.string(),
    type: z.literal('appStoreVersionPhasedReleases'),
  }),
})

export type AppStoreVersionPhasedReleaseUpdateRequest = z.infer<
  typeof AppStoreVersionPhasedReleaseUpdateRequestSchema
>

export const RoutingAppCoverageSchema = z.object({
  attributes: z
    .object({
      assetDeliveryState: AppMediaAssetStateSchema.exactOptional(),
      fileName: z.string().exactOptional(),
      fileSize: z.int().exactOptional(),
      sourceFileChecksum: z.string().exactOptional(),
      uploadOperations: z.array(UploadOperationSchema).exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appStoreVersion: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('routingAppCoverages'),
})

export type RoutingAppCoverage = z.infer<typeof RoutingAppCoverageSchema>

export const AppStoreVersionSubmissionSchema = z.object({
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appStoreVersion: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('appStoreVersionSubmissions'),
})

export type AppStoreVersionSubmission = z.infer<typeof AppStoreVersionSubmissionSchema>

export const IdfaDeclarationSchema = z.object({
  attributes: z
    .object({
      attributesActionWithPreviousAd: z.boolean().exactOptional(),
      attributesAppInstallationToPreviousAd: z.boolean().exactOptional(),
      honorsLimitedAdTracking: z.boolean().exactOptional(),
      servesAds: z.boolean().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      appStoreVersion: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('idfaDeclarations'),
})

export type IdfaDeclaration = z.infer<typeof IdfaDeclarationSchema>

export const AppStoreVersionResponseSchema = z.object({
  data: AppStoreVersionSchema,
  included: z
    .array(
      z.xor([
        AgeRatingDeclarationSchema,
        AppStoreVersionLocalizationSchema,
        BuildSchema,
        AppStoreVersionPhasedReleaseSchema,
        RoutingAppCoverageSchema,
        AppStoreReviewDetailSchema,
        AppStoreVersionSubmissionSchema,
        IdfaDeclarationSchema,
      ]),
    )
    .exactOptional(),
  links: DocumentLinksSchema,
})

export type AppStoreVersionResponse = z.infer<typeof AppStoreVersionResponseSchema>

export const AppStoreVersionSubmissionCreateRequestSchema = z.object({
  data: z.object({
    relationships: z.object({
      appStoreVersion: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }),
      }),
    }),
    type: z.literal('appStoreVersionSubmissions'),
  }),
})

export type AppStoreVersionSubmissionCreateRequest = z.infer<
  typeof AppStoreVersionSubmissionCreateRequestSchema
>

export const AppStoreVersionSubmissionResponseSchema = z.object({
  data: AppStoreVersionSubmissionSchema,
  links: DocumentLinksSchema,
})

export type AppStoreVersionSubmissionResponse = z.infer<
  typeof AppStoreVersionSubmissionResponseSchema
>

export const AppStoreVersionUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        copyright: z.string().exactOptional(),
        downloadable: z.boolean().exactOptional(),
        earliestReleaseDate: z.iso.datetime({ offset: true }).exactOptional(),
        releaseType: z.enum(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED']).exactOptional(),
        usesIdfa: z.boolean().exactOptional(),
        versionString: z.string().exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    relationships: z
      .object({
        build: z
          .object({ data: z.object({ id: z.string(), type: z.literal('builds') }).exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('appStoreVersions'),
  }),
})

export type AppStoreVersionUpdateRequest = z.infer<typeof AppStoreVersionUpdateRequestSchema>

export const AppStoreVersionsResponseSchema = z.object({
  data: z.array(AppStoreVersionSchema),
  included: z
    .array(
      z.xor([
        AgeRatingDeclarationSchema,
        AppStoreVersionLocalizationSchema,
        BuildSchema,
        AppStoreVersionPhasedReleaseSchema,
        RoutingAppCoverageSchema,
        AppStoreReviewDetailSchema,
        AppStoreVersionSubmissionSchema,
        IdfaDeclarationSchema,
      ]),
    )
    .exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppStoreVersionsResponse = z.infer<typeof AppStoreVersionsResponseSchema>

export const AppUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        availableInNewTerritories: z.boolean().exactOptional(),
        bundleId: z.string().exactOptional(),
        contentRightsDeclaration: z
          .enum(['DOES_NOT_USE_THIRD_PARTY_CONTENT', 'USES_THIRD_PARTY_CONTENT'])
          .exactOptional(),
        primaryLocale: z.string().exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    relationships: z
      .object({
        availableTerritories: z
          .object({
            data: z
              .array(z.object({ id: z.string(), type: z.literal('territories') }))
              .exactOptional(),
          })
          .exactOptional(),
        prices: z
          .object({
            data: z
              .array(z.object({ id: z.string(), type: z.literal('appPrices') }))
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('apps'),
  }),
})

export type AppUpdateRequest = z.infer<typeof AppUpdateRequestSchema>

export const AppsResponseSchema = z.object({
  data: z.array(AppSchema),
  included: z
    .array(
      z.xor([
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
    )
    .exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type AppsResponse = z.infer<typeof AppsResponseSchema>

export const BetaAppLocalizationCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      description: z.string().exactOptional(),
      feedbackEmail: z.string().exactOptional(),
      locale: z.string(),
      marketingUrl: z.string().exactOptional(),
      privacyPolicyUrl: z.string().exactOptional(),
      tvOsPrivacyPolicy: z.string().exactOptional(),
    }),
    relationships: z.object({
      app: z.object({ data: z.object({ id: z.string(), type: z.literal('apps') }) }),
    }),
    type: z.literal('betaAppLocalizations'),
  }),
})

export type BetaAppLocalizationCreateRequest = z.infer<
  typeof BetaAppLocalizationCreateRequestSchema
>

export const BetaAppLocalizationResponseSchema = z.object({
  data: BetaAppLocalizationSchema,
  included: z.array(AppSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type BetaAppLocalizationResponse = z.infer<typeof BetaAppLocalizationResponseSchema>

export const BetaAppLocalizationUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        description: z.string().exactOptional(),
        feedbackEmail: z.string().exactOptional(),
        marketingUrl: z.string().exactOptional(),
        privacyPolicyUrl: z.string().exactOptional(),
        tvOsPrivacyPolicy: z.string().exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    type: z.literal('betaAppLocalizations'),
  }),
})

export type BetaAppLocalizationUpdateRequest = z.infer<
  typeof BetaAppLocalizationUpdateRequestSchema
>

export const BetaAppLocalizationsResponseSchema = z.object({
  data: z.array(BetaAppLocalizationSchema),
  included: z.array(AppSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaAppLocalizationsResponse = z.infer<typeof BetaAppLocalizationsResponseSchema>

export const BetaAppReviewDetailResponseSchema = z.object({
  data: BetaAppReviewDetailSchema,
  included: z.array(AppSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type BetaAppReviewDetailResponse = z.infer<typeof BetaAppReviewDetailResponseSchema>

export const BetaAppReviewDetailUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        contactEmail: z.string().exactOptional(),
        contactFirstName: z.string().exactOptional(),
        contactLastName: z.string().exactOptional(),
        contactPhone: z.string().exactOptional(),
        demoAccountName: z.string().exactOptional(),
        demoAccountPassword: z.string().exactOptional(),
        demoAccountRequired: z.boolean().exactOptional(),
        notes: z.string().exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    type: z.literal('betaAppReviewDetails'),
  }),
})

export type BetaAppReviewDetailUpdateRequest = z.infer<
  typeof BetaAppReviewDetailUpdateRequestSchema
>

export const BetaAppReviewDetailsResponseSchema = z.object({
  data: z.array(BetaAppReviewDetailSchema),
  included: z.array(AppSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaAppReviewDetailsResponse = z.infer<typeof BetaAppReviewDetailsResponseSchema>

export const BetaReviewStateSchema = z.enum([
  'WAITING_FOR_REVIEW',
  'IN_REVIEW',
  'REJECTED',
  'APPROVED',
])

export type BetaReviewState = z.infer<typeof BetaReviewStateSchema>

export const BetaAppReviewSubmissionSchema = z.object({
  attributes: z.object({ betaReviewState: BetaReviewStateSchema.exactOptional() }).exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      build: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('builds') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('betaAppReviewSubmissions'),
})

export type BetaAppReviewSubmission = z.infer<typeof BetaAppReviewSubmissionSchema>

export const BetaAppReviewSubmissionCreateRequestSchema = z.object({
  data: z.object({
    relationships: z.object({
      build: z.object({ data: z.object({ id: z.string(), type: z.literal('builds') }) }),
    }),
    type: z.literal('betaAppReviewSubmissions'),
  }),
})

export type BetaAppReviewSubmissionCreateRequest = z.infer<
  typeof BetaAppReviewSubmissionCreateRequestSchema
>

export const BetaAppReviewSubmissionResponseSchema = z.object({
  data: BetaAppReviewSubmissionSchema,
  included: z.array(BuildSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type BetaAppReviewSubmissionResponse = z.infer<typeof BetaAppReviewSubmissionResponseSchema>

export const BetaAppReviewSubmissionsResponseSchema = z.object({
  data: z.array(BetaAppReviewSubmissionSchema),
  included: z.array(BuildSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaAppReviewSubmissionsResponse = z.infer<
  typeof BetaAppReviewSubmissionsResponseSchema
>

export const BetaBuildLocalizationSchema = z.object({
  attributes: z
    .object({ locale: z.string().exactOptional(), whatsNew: z.string().exactOptional() })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      build: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('builds') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('betaBuildLocalizations'),
})

export type BetaBuildLocalization = z.infer<typeof BetaBuildLocalizationSchema>

export const BetaBuildLocalizationCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ locale: z.string(), whatsNew: z.string().exactOptional() }),
    relationships: z.object({
      build: z.object({ data: z.object({ id: z.string(), type: z.literal('builds') }) }),
    }),
    type: z.literal('betaBuildLocalizations'),
  }),
})

export type BetaBuildLocalizationCreateRequest = z.infer<
  typeof BetaBuildLocalizationCreateRequestSchema
>

export const BetaBuildLocalizationResponseSchema = z.object({
  data: BetaBuildLocalizationSchema,
  included: z.array(BuildSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type BetaBuildLocalizationResponse = z.infer<typeof BetaBuildLocalizationResponseSchema>

export const BetaBuildLocalizationUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ whatsNew: z.string().exactOptional() }).exactOptional(),
    id: z.string(),
    type: z.literal('betaBuildLocalizations'),
  }),
})

export type BetaBuildLocalizationUpdateRequest = z.infer<
  typeof BetaBuildLocalizationUpdateRequestSchema
>

export const BetaBuildLocalizationsResponseSchema = z.object({
  data: z.array(BetaBuildLocalizationSchema),
  included: z.array(BuildSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaBuildLocalizationsResponse = z.infer<typeof BetaBuildLocalizationsResponseSchema>

export const BetaGroupBetaTestersLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
})

export type BetaGroupBetaTestersLinkagesRequest = z.infer<
  typeof BetaGroupBetaTestersLinkagesRequestSchema
>

export const BetaGroupBetaTestersLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaGroupBetaTestersLinkagesResponse = z.infer<
  typeof BetaGroupBetaTestersLinkagesResponseSchema
>

export const BetaGroupBuildsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
})

export type BetaGroupBuildsLinkagesRequest = z.infer<typeof BetaGroupBuildsLinkagesRequestSchema>

export const BetaGroupBuildsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaGroupBuildsLinkagesResponse = z.infer<typeof BetaGroupBuildsLinkagesResponseSchema>

export const BetaGroupCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      feedbackEnabled: z.boolean().exactOptional(),
      name: z.string(),
      publicLinkEnabled: z.boolean().exactOptional(),
      publicLinkLimit: z.int().exactOptional(),
      publicLinkLimitEnabled: z.boolean().exactOptional(),
    }),
    relationships: z.object({
      app: z.object({ data: z.object({ id: z.string(), type: z.literal('apps') }) }),
      betaTesters: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('betaTesters') }))
            .exactOptional(),
        })
        .exactOptional(),
      builds: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('builds') })).exactOptional(),
        })
        .exactOptional(),
    }),
    type: z.literal('betaGroups'),
  }),
})

export type BetaGroupCreateRequest = z.infer<typeof BetaGroupCreateRequestSchema>

export const BetaInviteTypeSchema = z.enum(['EMAIL', 'PUBLIC_LINK'])

export type BetaInviteType = z.infer<typeof BetaInviteTypeSchema>

export const BetaTesterSchema = z.object({
  attributes: z
    .object({
      email: z.email().exactOptional(),
      firstName: z.string().exactOptional(),
      inviteType: BetaInviteTypeSchema.exactOptional(),
      lastName: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      apps: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('apps') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      betaGroups: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('betaGroups') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      builds: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('builds') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('betaTesters'),
})

export type BetaTester = z.infer<typeof BetaTesterSchema>

export const BetaGroupResponseSchema = z.object({
  data: BetaGroupSchema,
  included: z.array(z.xor([AppSchema, BuildSchema, BetaTesterSchema])).exactOptional(),
  links: DocumentLinksSchema,
})

export type BetaGroupResponse = z.infer<typeof BetaGroupResponseSchema>

export const BetaGroupUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        feedbackEnabled: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        publicLinkEnabled: z.boolean().exactOptional(),
        publicLinkLimit: z.int().exactOptional(),
        publicLinkLimitEnabled: z.boolean().exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    type: z.literal('betaGroups'),
  }),
})

export type BetaGroupUpdateRequest = z.infer<typeof BetaGroupUpdateRequestSchema>

export const BetaGroupsResponseSchema = z.object({
  data: z.array(BetaGroupSchema),
  included: z.array(z.xor([AppSchema, BuildSchema, BetaTesterSchema])).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaGroupsResponse = z.infer<typeof BetaGroupsResponseSchema>

export const BetaLicenseAgreementResponseSchema = z.object({
  data: BetaLicenseAgreementSchema,
  included: z.array(AppSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type BetaLicenseAgreementResponse = z.infer<typeof BetaLicenseAgreementResponseSchema>

export const BetaLicenseAgreementUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ agreementText: z.string().exactOptional() }).exactOptional(),
    id: z.string(),
    type: z.literal('betaLicenseAgreements'),
  }),
})

export type BetaLicenseAgreementUpdateRequest = z.infer<
  typeof BetaLicenseAgreementUpdateRequestSchema
>

export const BetaLicenseAgreementsResponseSchema = z.object({
  data: z.array(BetaLicenseAgreementSchema),
  included: z.array(AppSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaLicenseAgreementsResponse = z.infer<typeof BetaLicenseAgreementsResponseSchema>

export const BetaTesterAppsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
})

export type BetaTesterAppsLinkagesRequest = z.infer<typeof BetaTesterAppsLinkagesRequestSchema>

export const BetaTesterAppsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaTesterAppsLinkagesResponse = z.infer<typeof BetaTesterAppsLinkagesResponseSchema>

export const BetaTesterBetaGroupsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
})

export type BetaTesterBetaGroupsLinkagesRequest = z.infer<
  typeof BetaTesterBetaGroupsLinkagesRequestSchema
>

export const BetaTesterBetaGroupsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaTesterBetaGroupsLinkagesResponse = z.infer<
  typeof BetaTesterBetaGroupsLinkagesResponseSchema
>

export const BetaTesterBuildsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
})

export type BetaTesterBuildsLinkagesRequest = z.infer<typeof BetaTesterBuildsLinkagesRequestSchema>

export const BetaTesterBuildsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaTesterBuildsLinkagesResponse = z.infer<
  typeof BetaTesterBuildsLinkagesResponseSchema
>

export const BetaTesterCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      email: z.email(),
      firstName: z.string().exactOptional(),
      lastName: z.string().exactOptional(),
    }),
    relationships: z
      .object({
        betaGroups: z
          .object({
            data: z
              .array(z.object({ id: z.string(), type: z.literal('betaGroups') }))
              .exactOptional(),
          })
          .exactOptional(),
        builds: z
          .object({
            data: z.array(z.object({ id: z.string(), type: z.literal('builds') })).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('betaTesters'),
  }),
})

export type BetaTesterCreateRequest = z.infer<typeof BetaTesterCreateRequestSchema>

export const BetaTesterInvitationSchema = z.object({
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('betaTesterInvitations'),
})

export type BetaTesterInvitation = z.infer<typeof BetaTesterInvitationSchema>

export const BetaTesterInvitationCreateRequestSchema = z.object({
  data: z.object({
    relationships: z.object({
      app: z.object({ data: z.object({ id: z.string(), type: z.literal('apps') }) }),
      betaTester: z.object({ data: z.object({ id: z.string(), type: z.literal('betaTesters') }) }),
    }),
    type: z.literal('betaTesterInvitations'),
  }),
})

export type BetaTesterInvitationCreateRequest = z.infer<
  typeof BetaTesterInvitationCreateRequestSchema
>

export const BetaTesterInvitationResponseSchema = z.object({
  data: BetaTesterInvitationSchema,
  links: DocumentLinksSchema,
})

export type BetaTesterInvitationResponse = z.infer<typeof BetaTesterInvitationResponseSchema>

export const BetaTesterResponseSchema = z.object({
  data: BetaTesterSchema,
  included: z.array(z.xor([AppSchema, BetaGroupSchema, BuildSchema])).exactOptional(),
  links: DocumentLinksSchema,
})

export type BetaTesterResponse = z.infer<typeof BetaTesterResponseSchema>

export const BetaTestersResponseSchema = z.object({
  data: z.array(BetaTesterSchema),
  included: z.array(z.xor([AppSchema, BetaGroupSchema, BuildSchema])).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BetaTestersResponse = z.infer<typeof BetaTestersResponseSchema>

export const BuildAppEncryptionDeclarationLinkageRequestSchema = z.object({
  data: z.object({ id: z.string(), type: z.literal('appEncryptionDeclarations') }),
})

export type BuildAppEncryptionDeclarationLinkageRequest = z.infer<
  typeof BuildAppEncryptionDeclarationLinkageRequestSchema
>

export const BuildAppEncryptionDeclarationLinkageResponseSchema = z.object({
  data: z.object({ id: z.string(), type: z.literal('appEncryptionDeclarations') }),
  links: DocumentLinksSchema,
})

export type BuildAppEncryptionDeclarationLinkageResponse = z.infer<
  typeof BuildAppEncryptionDeclarationLinkageResponseSchema
>

export const ExternalBetaStateSchema = z.enum([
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

export type ExternalBetaState = z.infer<typeof ExternalBetaStateSchema>

export const InternalBetaStateSchema = z.enum([
  'PROCESSING',
  'PROCESSING_EXCEPTION',
  'MISSING_EXPORT_COMPLIANCE',
  'READY_FOR_BETA_TESTING',
  'IN_BETA_TESTING',
  'EXPIRED',
  'IN_EXPORT_COMPLIANCE_REVIEW',
])

export type InternalBetaState = z.infer<typeof InternalBetaStateSchema>

export const BuildBetaDetailSchema = z.object({
  attributes: z
    .object({
      autoNotifyEnabled: z.boolean().exactOptional(),
      externalBuildState: ExternalBetaStateSchema.exactOptional(),
      internalBuildState: InternalBetaStateSchema.exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      build: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('builds') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('buildBetaDetails'),
})

export type BuildBetaDetail = z.infer<typeof BuildBetaDetailSchema>

export const BuildBetaDetailResponseSchema = z.object({
  data: BuildBetaDetailSchema,
  included: z.array(BuildSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type BuildBetaDetailResponse = z.infer<typeof BuildBetaDetailResponseSchema>

export const BuildBetaDetailUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ autoNotifyEnabled: z.boolean().exactOptional() }).exactOptional(),
    id: z.string(),
    type: z.literal('buildBetaDetails'),
  }),
})

export type BuildBetaDetailUpdateRequest = z.infer<typeof BuildBetaDetailUpdateRequestSchema>

export const BuildBetaDetailsResponseSchema = z.object({
  data: z.array(BuildBetaDetailSchema),
  included: z.array(BuildSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BuildBetaDetailsResponse = z.infer<typeof BuildBetaDetailsResponseSchema>

export const BuildBetaGroupsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
})

export type BuildBetaGroupsLinkagesRequest = z.infer<typeof BuildBetaGroupsLinkagesRequestSchema>

export const BuildBetaNotificationSchema = z.object({
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('buildBetaNotifications'),
})

export type BuildBetaNotification = z.infer<typeof BuildBetaNotificationSchema>

export const BuildBetaNotificationCreateRequestSchema = z.object({
  data: z.object({
    relationships: z.object({
      build: z.object({ data: z.object({ id: z.string(), type: z.literal('builds') }) }),
    }),
    type: z.literal('buildBetaNotifications'),
  }),
})

export type BuildBetaNotificationCreateRequest = z.infer<
  typeof BuildBetaNotificationCreateRequestSchema
>

export const BuildBetaNotificationResponseSchema = z.object({
  data: BuildBetaNotificationSchema,
  links: DocumentLinksSchema,
})

export type BuildBetaNotificationResponse = z.infer<typeof BuildBetaNotificationResponseSchema>

export const IconAssetTypeSchema = z.enum([
  'APP_STORE',
  'MESSAGES_APP_STORE',
  'WATCH_APP_STORE',
  'TV_OS_HOME_SCREEN',
  'TV_OS_TOP_SHELF',
])

export type IconAssetType = z.infer<typeof IconAssetTypeSchema>

export const BuildIconSchema = z.object({
  attributes: z
    .object({
      iconAsset: ImageAssetSchema.exactOptional(),
      iconType: IconAssetTypeSchema.exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('buildIcons'),
})

export type BuildIcon = z.infer<typeof BuildIconSchema>

export const BuildIconsResponseSchema = z.object({
  data: z.array(BuildIconSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BuildIconsResponse = z.infer<typeof BuildIconsResponseSchema>

export const BuildIndividualTestersLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
})

export type BuildIndividualTestersLinkagesRequest = z.infer<
  typeof BuildIndividualTestersLinkagesRequestSchema
>

export const BuildIndividualTestersLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BuildIndividualTestersLinkagesResponse = z.infer<
  typeof BuildIndividualTestersLinkagesResponseSchema
>

export const DiagnosticSignatureSchema = z.object({
  attributes: z
    .object({
      diagnosticType: z.literal('DISK_WRITES').exactOptional(),
      signature: z.string().exactOptional(),
      weight: z.number().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('diagnosticSignatures'),
})

export type DiagnosticSignature = z.infer<typeof DiagnosticSignatureSchema>

export const BuildResponseSchema = z.object({
  data: BuildSchema,
  included: z
    .array(
      z.xor([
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
    )
    .exactOptional(),
  links: DocumentLinksSchema,
})

export type BuildResponse = z.infer<typeof BuildResponseSchema>

export const BuildUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        expired: z.boolean().exactOptional(),
        usesNonExemptEncryption: z.boolean().exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    relationships: z
      .object({
        appEncryptionDeclaration: z
          .object({
            data: z
              .object({ id: z.string(), type: z.literal('appEncryptionDeclarations') })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('builds'),
  }),
})

export type BuildUpdateRequest = z.infer<typeof BuildUpdateRequestSchema>

export const BuildsResponseSchema = z.object({
  data: z.array(BuildSchema),
  included: z
    .array(
      z.xor([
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
    )
    .exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BuildsResponse = z.infer<typeof BuildsResponseSchema>

export const BundleIdPlatformSchema = z.enum(['IOS', 'MAC_OS'])

export type BundleIdPlatform = z.infer<typeof BundleIdPlatformSchema>

export const BundleIdSchema = z.object({
  attributes: z
    .object({
      identifier: z.string().exactOptional(),
      name: z.string().exactOptional(),
      platform: BundleIdPlatformSchema.exactOptional(),
      seedId: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      app: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('apps') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      bundleIdCapabilities: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('bundleIdCapabilities') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      profiles: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('profiles') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('bundleIds'),
})

export type BundleId = z.infer<typeof BundleIdSchema>

export const CapabilityTypeSchema = z.enum([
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

export type CapabilityType = z.infer<typeof CapabilityTypeSchema>

export const CapabilityOptionSchema = z.object({
  description: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  enabledByDefault: z.boolean().exactOptional(),
  key: z
    .enum([
      'XCODE_5',
      'XCODE_6',
      'COMPLETE_PROTECTION',
      'PROTECTED_UNLESS_OPEN',
      'PROTECTED_UNTIL_FIRST_USER_AUTH',
      'PRIMARY_APP_CONSENT',
    ])
    .exactOptional(),
  name: z.string().exactOptional(),
  supportsWildcard: z.boolean().exactOptional(),
})

export type CapabilityOption = z.infer<typeof CapabilityOptionSchema>

export const CapabilitySettingSchema = z.object({
  allowedInstances: z.enum(['ENTRY', 'SINGLE', 'MULTIPLE']).exactOptional(),
  description: z.string().exactOptional(),
  enabledByDefault: z.boolean().exactOptional(),
  key: z
    .enum(['ICLOUD_VERSION', 'DATA_PROTECTION_PERMISSION_LEVEL', 'APPLE_ID_AUTH_APP_CONSENT'])
    .exactOptional(),
  minInstances: z.int().exactOptional(),
  name: z.string().exactOptional(),
  options: z.array(CapabilityOptionSchema).exactOptional(),
  visible: z.boolean().exactOptional(),
})

export type CapabilitySetting = z.infer<typeof CapabilitySettingSchema>

export const BundleIdCapabilitySchema = z.object({
  attributes: z
    .object({
      capabilityType: CapabilityTypeSchema.exactOptional(),
      settings: z.array(CapabilitySettingSchema).exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('bundleIdCapabilities'),
})

export type BundleIdCapability = z.infer<typeof BundleIdCapabilitySchema>

export const BundleIdCapabilitiesResponseSchema = z.object({
  data: z.array(BundleIdCapabilitySchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BundleIdCapabilitiesResponse = z.infer<typeof BundleIdCapabilitiesResponseSchema>

export const BundleIdCapabilityCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      capabilityType: CapabilityTypeSchema,
      settings: z.array(CapabilitySettingSchema).exactOptional(),
    }),
    relationships: z.object({
      bundleId: z.object({ data: z.object({ id: z.string(), type: z.literal('bundleIds') }) }),
    }),
    type: z.literal('bundleIdCapabilities'),
  }),
})

export type BundleIdCapabilityCreateRequest = z.infer<typeof BundleIdCapabilityCreateRequestSchema>

export const BundleIdCapabilityResponseSchema = z.object({
  data: BundleIdCapabilitySchema,
  links: DocumentLinksSchema,
})

export type BundleIdCapabilityResponse = z.infer<typeof BundleIdCapabilityResponseSchema>

export const BundleIdCapabilityUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        capabilityType: CapabilityTypeSchema.exactOptional(),
        settings: z.array(CapabilitySettingSchema).exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    type: z.literal('bundleIdCapabilities'),
  }),
})

export type BundleIdCapabilityUpdateRequest = z.infer<typeof BundleIdCapabilityUpdateRequestSchema>

export const BundleIdCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      identifier: z.string(),
      name: z.string(),
      platform: BundleIdPlatformSchema,
      seedId: z.string().exactOptional(),
    }),
    type: z.literal('bundleIds'),
  }),
})

export type BundleIdCreateRequest = z.infer<typeof BundleIdCreateRequestSchema>

export const ProfileSchema = z.object({
  attributes: z
    .object({
      createdDate: z.iso.datetime({ offset: true }).exactOptional(),
      expirationDate: z.iso.datetime({ offset: true }).exactOptional(),
      name: z.string().exactOptional(),
      platform: BundleIdPlatformSchema.exactOptional(),
      profileContent: z.string().exactOptional(),
      profileState: z.enum(['ACTIVE', 'INVALID']).exactOptional(),
      profileType: z
        .enum([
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
        ])
        .exactOptional(),
      uuid: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      bundleId: z
        .object({
          data: z.object({ id: z.string(), type: z.literal('bundleIds') }).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
        })
        .exactOptional(),
      certificates: z
        .object({
          data: z
            .array(z.object({ id: z.string(), type: z.literal('certificates') }))
            .exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
      devices: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('devices') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('profiles'),
})

export type Profile = z.infer<typeof ProfileSchema>

export const BundleIdResponseSchema = z.object({
  data: BundleIdSchema,
  included: z.array(z.xor([ProfileSchema, BundleIdCapabilitySchema, AppSchema])).exactOptional(),
  links: DocumentLinksSchema,
})

export type BundleIdResponse = z.infer<typeof BundleIdResponseSchema>

export const BundleIdUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ name: z.string().exactOptional() }).exactOptional(),
    id: z.string(),
    type: z.literal('bundleIds'),
  }),
})

export type BundleIdUpdateRequest = z.infer<typeof BundleIdUpdateRequestSchema>

export const BundleIdsResponseSchema = z.object({
  data: z.array(BundleIdSchema),
  included: z.array(z.xor([ProfileSchema, BundleIdCapabilitySchema, AppSchema])).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type BundleIdsResponse = z.infer<typeof BundleIdsResponseSchema>

export const CertificateTypeSchema = z.enum([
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

export type CertificateType = z.infer<typeof CertificateTypeSchema>

export const CertificateSchema = z.object({
  attributes: z
    .object({
      certificateContent: z.string().exactOptional(),
      certificateType: CertificateTypeSchema.exactOptional(),
      displayName: z.string().exactOptional(),
      expirationDate: z.iso.datetime({ offset: true }).exactOptional(),
      name: z.string().exactOptional(),
      platform: BundleIdPlatformSchema.exactOptional(),
      serialNumber: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('certificates'),
})

export type Certificate = z.infer<typeof CertificateSchema>

export const CertificateCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ certificateType: CertificateTypeSchema, csrContent: z.string() }),
    type: z.literal('certificates'),
  }),
})

export type CertificateCreateRequest = z.infer<typeof CertificateCreateRequestSchema>

export const CertificateResponseSchema = z.object({
  data: CertificateSchema,
  links: DocumentLinksSchema,
})

export type CertificateResponse = z.infer<typeof CertificateResponseSchema>

export const CertificatesResponseSchema = z.object({
  data: z.array(CertificateSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type CertificatesResponse = z.infer<typeof CertificatesResponseSchema>

export const DeviceSchema = z.object({
  attributes: z
    .object({
      addedDate: z.iso.datetime({ offset: true }).exactOptional(),
      deviceClass: z
        .enum(['APPLE_WATCH', 'IPAD', 'IPHONE', 'IPOD', 'APPLE_TV', 'MAC'])
        .exactOptional(),
      model: z.string().exactOptional(),
      name: z.string().exactOptional(),
      platform: BundleIdPlatformSchema.exactOptional(),
      status: z.enum(['ENABLED', 'DISABLED']).exactOptional(),
      udid: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('devices'),
})

export type Device = z.infer<typeof DeviceSchema>

export const DeviceCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ name: z.string(), platform: BundleIdPlatformSchema, udid: z.string() }),
    type: z.literal('devices'),
  }),
})

export type DeviceCreateRequest = z.infer<typeof DeviceCreateRequestSchema>

export const DeviceResponseSchema = z.object({ data: DeviceSchema, links: DocumentLinksSchema })

export type DeviceResponse = z.infer<typeof DeviceResponseSchema>

export const DeviceUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        name: z.string().exactOptional(),
        status: z.enum(['ENABLED', 'DISABLED']).exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    type: z.literal('devices'),
  }),
})

export type DeviceUpdateRequest = z.infer<typeof DeviceUpdateRequestSchema>

export const DevicesResponseSchema = z.object({
  data: z.array(DeviceSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type DevicesResponse = z.infer<typeof DevicesResponseSchema>

export const DiagnosticLogSchema = z.object({
  id: z.string(),
  links: ResourceLinksSchema,
  type: z.literal('diagnosticLogs'),
})

export type DiagnosticLog = z.infer<typeof DiagnosticLogSchema>

export const DiagnosticLogsResponseSchema = z.object({
  data: z.array(DiagnosticLogSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type DiagnosticLogsResponse = z.infer<typeof DiagnosticLogsResponseSchema>

export const DiagnosticSignaturesResponseSchema = z.object({
  data: z.array(DiagnosticSignatureSchema),
  included: z.array(DiagnosticLogSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type DiagnosticSignaturesResponse = z.infer<typeof DiagnosticSignaturesResponseSchema>

export const EndUserLicenseAgreementCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ agreementText: z.string() }),
    relationships: z.object({
      app: z.object({ data: z.object({ id: z.string(), type: z.literal('apps') }) }),
      territories: z.object({
        data: z.array(z.object({ id: z.string(), type: z.literal('territories') })),
      }),
    }),
    type: z.literal('endUserLicenseAgreements'),
  }),
})

export type EndUserLicenseAgreementCreateRequest = z.infer<
  typeof EndUserLicenseAgreementCreateRequestSchema
>

export const EndUserLicenseAgreementResponseSchema = z.object({
  data: EndUserLicenseAgreementSchema,
  included: z.array(TerritorySchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type EndUserLicenseAgreementResponse = z.infer<typeof EndUserLicenseAgreementResponseSchema>

export const EndUserLicenseAgreementUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ agreementText: z.string().exactOptional() }).exactOptional(),
    id: z.string(),
    relationships: z
      .object({
        territories: z
          .object({
            data: z
              .array(z.object({ id: z.string(), type: z.literal('territories') }))
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('endUserLicenseAgreements'),
  }),
})

export type EndUserLicenseAgreementUpdateRequest = z.infer<
  typeof EndUserLicenseAgreementUpdateRequestSchema
>

export const ErrorResponseSchema = z.object({
  errors: z
    .array(
      z.object({
        code: z.string(),
        detail: z.string(),
        id: z.string().exactOptional(),
        source: z
          .xor([
            z.object({ pointer: z.string().exactOptional() }),
            z.object({ parameter: z.string().exactOptional() }),
          ])
          .exactOptional(),
        status: z.string(),
        title: z.string(),
      }),
    )
    .exactOptional(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') })),
})

export type GameCenterEnabledVersionCompatibleVersionsLinkagesRequest = z.infer<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema
>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type GameCenterEnabledVersionCompatibleVersionsLinkagesResponse = z.infer<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema
>

export const GameCenterEnabledVersionsResponseSchema = z.object({
  data: z.array(GameCenterEnabledVersionSchema),
  included: z.array(GameCenterEnabledVersionSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type GameCenterEnabledVersionsResponse = z.infer<
  typeof GameCenterEnabledVersionsResponseSchema
>

export const IdfaDeclarationCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      attributesActionWithPreviousAd: z.boolean(),
      attributesAppInstallationToPreviousAd: z.boolean(),
      honorsLimitedAdTracking: z.boolean(),
      servesAds: z.boolean(),
    }),
    relationships: z.object({
      appStoreVersion: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }),
      }),
    }),
    type: z.literal('idfaDeclarations'),
  }),
})

export type IdfaDeclarationCreateRequest = z.infer<typeof IdfaDeclarationCreateRequestSchema>

export const IdfaDeclarationResponseSchema = z.object({
  data: IdfaDeclarationSchema,
  links: DocumentLinksSchema,
})

export type IdfaDeclarationResponse = z.infer<typeof IdfaDeclarationResponseSchema>

export const IdfaDeclarationUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        attributesActionWithPreviousAd: z.boolean().exactOptional(),
        attributesAppInstallationToPreviousAd: z.boolean().exactOptional(),
        honorsLimitedAdTracking: z.boolean().exactOptional(),
        servesAds: z.boolean().exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    type: z.literal('idfaDeclarations'),
  }),
})

export type IdfaDeclarationUpdateRequest = z.infer<typeof IdfaDeclarationUpdateRequestSchema>

export const InAppPurchaseResponseSchema = z.object({
  data: InAppPurchaseSchema,
  links: DocumentLinksSchema,
})

export type InAppPurchaseResponse = z.infer<typeof InAppPurchaseResponseSchema>

export const InAppPurchasesResponseSchema = z.object({
  data: z.array(InAppPurchaseSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type InAppPurchasesResponse = z.infer<typeof InAppPurchasesResponseSchema>

export const PerfPowerMetricsResponseSchema = z.object({
  data: z.array(PerfPowerMetricSchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type PerfPowerMetricsResponse = z.infer<typeof PerfPowerMetricsResponseSchema>

export const PreReleaseVersionsResponseSchema = z.object({
  data: z.array(PrereleaseVersionSchema),
  included: z.array(z.xor([BuildSchema, AppSchema])).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type PreReleaseVersionsResponse = z.infer<typeof PreReleaseVersionsResponseSchema>

export const PrereleaseVersionResponseSchema = z.object({
  data: PrereleaseVersionSchema,
  included: z.array(z.xor([BuildSchema, AppSchema])).exactOptional(),
  links: DocumentLinksSchema,
})

export type PrereleaseVersionResponse = z.infer<typeof PrereleaseVersionResponseSchema>

export const ProfileCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      name: z.string(),
      profileType: z.enum([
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
    relationships: z.object({
      bundleId: z.object({ data: z.object({ id: z.string(), type: z.literal('bundleIds') }) }),
      certificates: z.object({
        data: z.array(z.object({ id: z.string(), type: z.literal('certificates') })),
      }),
      devices: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('devices') })).exactOptional(),
        })
        .exactOptional(),
    }),
    type: z.literal('profiles'),
  }),
})

export type ProfileCreateRequest = z.infer<typeof ProfileCreateRequestSchema>

export const ProfileResponseSchema = z.object({
  data: ProfileSchema,
  included: z.array(z.xor([BundleIdSchema, DeviceSchema, CertificateSchema])).exactOptional(),
  links: DocumentLinksSchema,
})

export type ProfileResponse = z.infer<typeof ProfileResponseSchema>

export const ProfilesResponseSchema = z.object({
  data: z.array(ProfileSchema),
  included: z.array(z.xor([BundleIdSchema, DeviceSchema, CertificateSchema])).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type ProfilesResponse = z.infer<typeof ProfilesResponseSchema>

export const RoutingAppCoverageCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({ fileName: z.string(), fileSize: z.int() }),
    relationships: z.object({
      appStoreVersion: z.object({
        data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }),
      }),
    }),
    type: z.literal('routingAppCoverages'),
  }),
})

export type RoutingAppCoverageCreateRequest = z.infer<typeof RoutingAppCoverageCreateRequestSchema>

export const RoutingAppCoverageResponseSchema = z.object({
  data: RoutingAppCoverageSchema,
  links: DocumentLinksSchema,
})

export type RoutingAppCoverageResponse = z.infer<typeof RoutingAppCoverageResponseSchema>

export const RoutingAppCoverageUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        sourceFileChecksum: z.string().exactOptional(),
        uploaded: z.boolean().exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    type: z.literal('routingAppCoverages'),
  }),
})

export type RoutingAppCoverageUpdateRequest = z.infer<typeof RoutingAppCoverageUpdateRequestSchema>

export const TerritoriesResponseSchema = z.object({
  data: z.array(TerritorySchema),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type TerritoriesResponse = z.infer<typeof TerritoriesResponseSchema>

export const TerritoryResponseSchema = z.object({
  data: TerritorySchema,
  links: DocumentLinksSchema,
})

export type TerritoryResponse = z.infer<typeof TerritoryResponseSchema>

export const UserRoleSchema = z.enum([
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

export type UserRole = z.infer<typeof UserRoleSchema>

export const UserSchema = z.object({
  attributes: z
    .object({
      allAppsVisible: z.boolean().exactOptional(),
      firstName: z.string().exactOptional(),
      lastName: z.string().exactOptional(),
      provisioningAllowed: z.boolean().exactOptional(),
      roles: z.array(UserRoleSchema).exactOptional(),
      username: z.string().exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      visibleApps: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('apps') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('users'),
})

export type User = z.infer<typeof UserSchema>

export const UserInvitationSchema = z.object({
  attributes: z
    .object({
      allAppsVisible: z.boolean().exactOptional(),
      email: z.email().exactOptional(),
      expirationDate: z.iso.datetime({ offset: true }).exactOptional(),
      firstName: z.string().exactOptional(),
      lastName: z.string().exactOptional(),
      provisioningAllowed: z.boolean().exactOptional(),
      roles: z.array(UserRoleSchema).exactOptional(),
    })
    .exactOptional(),
  id: z.string(),
  links: ResourceLinksSchema,
  relationships: z
    .object({
      visibleApps: z
        .object({
          data: z.array(z.object({ id: z.string(), type: z.literal('apps') })).exactOptional(),
          links: z
            .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
            .exactOptional(),
          meta: PagingInformationSchema.exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  type: z.literal('userInvitations'),
})

export type UserInvitation = z.infer<typeof UserInvitationSchema>

export const UserInvitationCreateRequestSchema = z.object({
  data: z.object({
    attributes: z.object({
      allAppsVisible: z.boolean().exactOptional(),
      email: z.email(),
      firstName: z.string(),
      lastName: z.string(),
      provisioningAllowed: z.boolean().exactOptional(),
      roles: z.array(UserRoleSchema),
    }),
    relationships: z
      .object({
        visibleApps: z
          .object({
            data: z.array(z.object({ id: z.string(), type: z.literal('apps') })).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('userInvitations'),
  }),
})

export type UserInvitationCreateRequest = z.infer<typeof UserInvitationCreateRequestSchema>

export const UserInvitationResponseSchema = z.object({
  data: UserInvitationSchema,
  included: z.array(AppSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type UserInvitationResponse = z.infer<typeof UserInvitationResponseSchema>

export const UserInvitationsResponseSchema = z.object({
  data: z.array(UserInvitationSchema),
  included: z.array(AppSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type UserInvitationsResponse = z.infer<typeof UserInvitationsResponseSchema>

export const UserResponseSchema = z.object({
  data: UserSchema,
  included: z.array(AppSchema).exactOptional(),
  links: DocumentLinksSchema,
})

export type UserResponse = z.infer<typeof UserResponseSchema>

export const UserUpdateRequestSchema = z.object({
  data: z.object({
    attributes: z
      .object({
        allAppsVisible: z.boolean().exactOptional(),
        provisioningAllowed: z.boolean().exactOptional(),
        roles: z.array(UserRoleSchema).exactOptional(),
      })
      .exactOptional(),
    id: z.string(),
    relationships: z
      .object({
        visibleApps: z
          .object({
            data: z.array(z.object({ id: z.string(), type: z.literal('apps') })).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('users'),
  }),
})

export type UserUpdateRequest = z.infer<typeof UserUpdateRequestSchema>

export const UserVisibleAppsLinkagesRequestSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
})

export type UserVisibleAppsLinkagesRequest = z.infer<typeof UserVisibleAppsLinkagesRequestSchema>

export const UserVisibleAppsLinkagesResponseSchema = z.object({
  data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type UserVisibleAppsLinkagesResponse = z.infer<typeof UserVisibleAppsLinkagesResponseSchema>

export const UsersResponseSchema = z.object({
  data: z.array(UserSchema),
  included: z.array(AppSchema).exactOptional(),
  links: PagedDocumentLinksSchema,
  meta: PagingInformationSchema.exactOptional(),
})

export type UsersResponse = z.infer<typeof UsersResponseSchema>

export const ItcBearerTokenSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const patchV1AgeRatingDeclarationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AgeRatingDeclarationUpdateRequestSchema,
  response: AgeRatingDeclarationResponseSchema,
})

export const getV1AppCategoriesHandler = defineHandler({
  query: z.object({
    'filter[platforms]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
      )
      .exactOptional(),
    'exists[parent]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'fields[appCategories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['parent', 'platforms', 'subcategories'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['parent', 'subcategories'])),
      )
      .exactOptional(),
    'limit[subcategories]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: AppCategoriesResponseSchema,
})

export const getV1AppCategoriesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appCategories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['parent', 'platforms', 'subcategories'])),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['parent', 'subcategories'])),
      )
      .exactOptional(),
    'limit[subcategories]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: AppCategoryResponseSchema,
})

export const getV1AppCategoriesIdParentHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appCategories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['parent', 'platforms', 'subcategories'])),
      )
      .exactOptional(),
  }),
  response: AppCategoryResponseSchema,
})

export const getV1AppCategoriesIdSubcategoriesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appCategories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['parent', 'platforms', 'subcategories'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: AppCategoriesResponseSchema,
})

export const getV1AppEncryptionDeclarationsHandler = defineHandler({
  query: z.object({
    'filter[platform]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
      )
      .exactOptional(),
    'filter[app]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'fields[appEncryptionDeclarations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('app')),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AppEncryptionDeclarationsResponseSchema,
})

export const getV1AppEncryptionDeclarationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appEncryptionDeclarations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('app')),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AppEncryptionDeclarationResponseSchema,
})

export const getV1AppEncryptionDeclarationsIdAppHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AppResponseSchema,
})

export const postV1AppEncryptionDeclarationsIdRelationshipsBuildsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppEncryptionDeclarationBuildsLinkagesRequestSchema,
})

export const postV1AppInfoLocalizationsHandler = defineHandler({
  json: AppInfoLocalizationCreateRequestSchema,
  response: AppInfoLocalizationResponseSchema,
})

export const getV1AppInfoLocalizationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appInfoLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appInfo',
            'locale',
            'name',
            'privacyPolicyText',
            'privacyPolicyUrl',
            'subtitle',
          ]),
        ),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('appInfo')),
      )
      .exactOptional(),
  }),
  response: AppInfoLocalizationResponseSchema,
})

export const deleteV1AppInfoLocalizationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchV1AppInfoLocalizationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppInfoLocalizationUpdateRequestSchema,
  response: AppInfoLocalizationResponseSchema,
})

export const getV1AppInfosIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appInfos]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[ageRatingDeclarations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appCategories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['parent', 'platforms', 'subcategories'])),
      )
      .exactOptional(),
    'fields[appInfoLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appInfo',
            'locale',
            'name',
            'privacyPolicyText',
            'privacyPolicyUrl',
            'subtitle',
          ]),
        ),
      )
      .exactOptional(),
    'limit[appInfoLocalizations]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: AppInfoResponseSchema,
})

export const patchV1AppInfosIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppInfoUpdateRequestSchema,
  response: AppInfoResponseSchema,
})

export const getV1AppInfosIdAgeRatingDeclarationHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[ageRatingDeclarations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AgeRatingDeclarationResponseSchema,
})

export const getV1AppInfosIdAppInfoLocalizationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'filter[locale]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'fields[appInfos]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appInfoLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appInfo',
            'locale',
            'name',
            'privacyPolicyText',
            'privacyPolicyUrl',
            'subtitle',
          ]),
        ),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('appInfo')),
      )
      .exactOptional(),
  }),
  response: AppInfoLocalizationsResponseSchema,
})

export const getV1AppInfosIdPrimaryCategoryHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appCategories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['parent', 'platforms', 'subcategories'])),
      )
      .exactOptional(),
  }),
  response: AppCategoryResponseSchema,
})

export const getV1AppInfosIdPrimarySubcategoryOneHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appCategories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['parent', 'platforms', 'subcategories'])),
      )
      .exactOptional(),
  }),
  response: AppCategoryResponseSchema,
})

export const getV1AppInfosIdPrimarySubcategoryTwoHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appCategories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['parent', 'platforms', 'subcategories'])),
      )
      .exactOptional(),
  }),
  response: AppCategoryResponseSchema,
})

export const getV1AppInfosIdSecondaryCategoryHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appCategories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['parent', 'platforms', 'subcategories'])),
      )
      .exactOptional(),
  }),
  response: AppCategoryResponseSchema,
})

export const getV1AppInfosIdSecondarySubcategoryOneHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appCategories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['parent', 'platforms', 'subcategories'])),
      )
      .exactOptional(),
  }),
  response: AppCategoryResponseSchema,
})

export const getV1AppInfosIdSecondarySubcategoryTwoHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appCategories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['parent', 'platforms', 'subcategories'])),
      )
      .exactOptional(),
  }),
  response: AppCategoryResponseSchema,
})

export const postV1AppPreOrdersHandler = defineHandler({
  json: AppPreOrderCreateRequestSchema,
  response: AppPreOrderResponseSchema,
})

export const getV1AppPreOrdersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appPreOrders]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('app')),
      )
      .exactOptional(),
  }),
  response: AppPreOrderResponseSchema,
})

export const deleteV1AppPreOrdersIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchV1AppPreOrdersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppPreOrderUpdateRequestSchema,
  response: AppPreOrderResponseSchema,
})

export const postV1AppPreviewSetsHandler = defineHandler({
  json: AppPreviewSetCreateRequestSchema,
  response: AppPreviewSetResponseSchema,
})

export const getV1AppPreviewSetsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appPreviewSets]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appPreviews', 'appStoreVersionLocalization'])),
      )
      .exactOptional(),
    'fields[appPreviews]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[appPreviews]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: AppPreviewSetResponseSchema,
})

export const deleteV1AppPreviewSetsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getV1AppPreviewSetsIdAppPreviewsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appPreviews]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appPreviewSets]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('appPreviewSet')),
      )
      .exactOptional(),
  }),
  response: AppPreviewsResponseSchema,
})

export const getV1AppPreviewSetsIdRelationshipsAppPreviewsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: AppPreviewSetAppPreviewsLinkagesResponseSchema,
})

export const patchV1AppPreviewSetsIdRelationshipsAppPreviewsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppPreviewSetAppPreviewsLinkagesRequestSchema,
})

export const postV1AppPreviewsHandler = defineHandler({
  json: AppPreviewCreateRequestSchema,
  response: AppPreviewResponseSchema,
})

export const getV1AppPreviewsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appPreviews]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('appPreviewSet')),
      )
      .exactOptional(),
  }),
  response: AppPreviewResponseSchema,
})

export const deleteV1AppPreviewsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchV1AppPreviewsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppPreviewUpdateRequestSchema,
  response: AppPreviewResponseSchema,
})

export const getV1AppPricePointsHandler = defineHandler({
  query: z.object({
    'filter[priceTier]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[territory]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'fields[appPricePoints]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['priceTier', 'territory'])),
      )
      .exactOptional(),
    'fields[territories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('currency')),
      )
      .exactOptional(),
  }),
  response: AppPricePointsResponseSchema,
})

export const getV1AppPricePointsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appPricePoints]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['priceTier', 'territory'])),
      )
      .exactOptional(),
    'fields[territories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('currency')),
      )
      .exactOptional(),
  }),
  response: AppPricePointResponseSchema,
})

export const getV1AppPricePointsIdTerritoryHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[territories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('currency')),
      )
      .exactOptional(),
  }),
  response: TerritoryResponseSchema,
})

export const getV1AppPriceTiersHandler = defineHandler({
  query: z.object({
    'filter[id]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'fields[appPriceTiers]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('pricePoints')),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('pricePoints')),
      )
      .exactOptional(),
    'fields[appPricePoints]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
      )
      .exactOptional(),
    'limit[pricePoints]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: AppPriceTiersResponseSchema,
})

export const getV1AppPriceTiersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appPriceTiers]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('pricePoints')),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('pricePoints')),
      )
      .exactOptional(),
    'fields[appPricePoints]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
      )
      .exactOptional(),
    'limit[pricePoints]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: AppPriceTierResponseSchema,
})

export const getV1AppPriceTiersIdPricePointsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appPricePoints]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: AppPricePointsResponseSchema,
})

export const getV1AppPricesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appPrices]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'priceTier'])),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'priceTier'])),
      )
      .exactOptional(),
  }),
  response: AppPriceResponseSchema,
})

export const postV1AppScreenshotSetsHandler = defineHandler({
  json: AppScreenshotSetCreateRequestSchema,
  response: AppScreenshotSetResponseSchema,
})

export const getV1AppScreenshotSetsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appScreenshotSets]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType'])),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appScreenshots', 'appStoreVersionLocalization'])),
      )
      .exactOptional(),
    'fields[appScreenshots]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[appScreenshots]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: AppScreenshotSetResponseSchema,
})

export const deleteV1AppScreenshotSetsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getV1AppScreenshotSetsIdAppScreenshotsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appScreenshotSets]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType'])),
      )
      .exactOptional(),
    'fields[appScreenshots]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('appScreenshotSet')),
      )
      .exactOptional(),
  }),
  response: AppScreenshotsResponseSchema,
})

export const getV1AppScreenshotSetsIdRelationshipsAppScreenshotsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: AppScreenshotSetAppScreenshotsLinkagesResponseSchema,
})

export const patchV1AppScreenshotSetsIdRelationshipsAppScreenshotsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppScreenshotSetAppScreenshotsLinkagesRequestSchema,
})

export const postV1AppScreenshotsHandler = defineHandler({
  json: AppScreenshotCreateRequestSchema,
  response: AppScreenshotResponseSchema,
})

export const getV1AppScreenshotsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appScreenshots]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('appScreenshotSet')),
      )
      .exactOptional(),
  }),
  response: AppScreenshotResponseSchema,
})

export const deleteV1AppScreenshotsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchV1AppScreenshotsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppScreenshotUpdateRequestSchema,
  response: AppScreenshotResponseSchema,
})

export const postV1AppStoreReviewAttachmentsHandler = defineHandler({
  json: AppStoreReviewAttachmentCreateRequestSchema,
  response: AppStoreReviewAttachmentResponseSchema,
})

export const getV1AppStoreReviewAttachmentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appStoreReviewAttachments]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appStoreReviewDetail',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('appStoreReviewDetail')),
      )
      .exactOptional(),
  }),
  response: AppStoreReviewAttachmentResponseSchema,
})

export const deleteV1AppStoreReviewAttachmentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchV1AppStoreReviewAttachmentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppStoreReviewAttachmentUpdateRequestSchema,
  response: AppStoreReviewAttachmentResponseSchema,
})

export const postV1AppStoreReviewDetailsHandler = defineHandler({
  json: AppStoreReviewDetailCreateRequestSchema,
  response: AppStoreReviewDetailResponseSchema,
})

export const getV1AppStoreReviewDetailsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appStoreReviewDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appStoreReviewAttachments', 'appStoreVersion'])),
      )
      .exactOptional(),
    'fields[appStoreReviewAttachments]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appStoreReviewDetail',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      )
      .exactOptional(),
    'limit[appStoreReviewAttachments]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: AppStoreReviewDetailResponseSchema,
})

export const patchV1AppStoreReviewDetailsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppStoreReviewDetailUpdateRequestSchema,
  response: AppStoreReviewDetailResponseSchema,
})

export const getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appStoreReviewDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appStoreReviewAttachments]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appStoreReviewDetail',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('appStoreReviewDetail')),
      )
      .exactOptional(),
  }),
  response: AppStoreReviewAttachmentsResponseSchema,
})

export const postV1AppStoreVersionLocalizationsHandler = defineHandler({
  json: AppStoreVersionLocalizationCreateRequestSchema,
  response: AppStoreVersionLocalizationResponseSchema,
})

export const getV1AppStoreVersionLocalizationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appStoreVersionLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appPreviewSets', 'appScreenshotSets', 'appStoreVersion'])),
      )
      .exactOptional(),
    'fields[appScreenshotSets]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType'])),
      )
      .exactOptional(),
    'fields[appPreviewSets]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
      )
      .exactOptional(),
    'limit[appPreviewSets]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[appScreenshotSets]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: AppStoreVersionLocalizationResponseSchema,
})

export const deleteV1AppStoreVersionLocalizationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchV1AppStoreVersionLocalizationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppStoreVersionLocalizationUpdateRequestSchema,
  response: AppStoreVersionLocalizationResponseSchema,
})

export const getV1AppStoreVersionLocalizationsIdAppPreviewSetsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'filter[previewType]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appStoreVersionLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appPreviews]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appPreviewSets]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appPreviews', 'appStoreVersionLocalization', 'previewType'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appPreviews', 'appStoreVersionLocalization'])),
      )
      .exactOptional(),
  }),
  response: AppPreviewSetsResponseSchema,
})

export const getV1AppStoreVersionLocalizationsIdAppScreenshotSetsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'filter[screenshotDisplayType]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appStoreVersionLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appScreenshotSets]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appScreenshots', 'appStoreVersionLocalization', 'screenshotDisplayType'])),
      )
      .exactOptional(),
    'fields[appScreenshots]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appScreenshots', 'appStoreVersionLocalization'])),
      )
      .exactOptional(),
  }),
  response: AppScreenshotSetsResponseSchema,
})

export const postV1AppStoreVersionPhasedReleasesHandler = defineHandler({
  json: AppStoreVersionPhasedReleaseCreateRequestSchema,
  response: AppStoreVersionPhasedReleaseResponseSchema,
})

export const deleteV1AppStoreVersionPhasedReleasesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchV1AppStoreVersionPhasedReleasesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppStoreVersionPhasedReleaseUpdateRequestSchema,
  response: AppStoreVersionPhasedReleaseResponseSchema,
})

export const postV1AppStoreVersionSubmissionsHandler = defineHandler({
  json: AppStoreVersionSubmissionCreateRequestSchema,
  response: AppStoreVersionSubmissionResponseSchema,
})

export const deleteV1AppStoreVersionSubmissionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postV1AppStoreVersionsHandler = defineHandler({
  json: AppStoreVersionCreateRequestSchema,
  response: AppStoreVersionResponseSchema,
})

export const getV1AppStoreVersionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appStoreVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appStoreVersionLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[idfaDeclarations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appStoreVersion',
            'attributesActionWithPreviousAd',
            'attributesAppInstallationToPreviousAd',
            'honorsLimitedAdTracking',
            'servesAds',
          ]),
        ),
      )
      .exactOptional(),
    'fields[routingAppCoverages]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appStoreVersion',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      )
      .exactOptional(),
    'fields[appStoreVersionPhasedReleases]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appStoreVersion',
            'currentDayNumber',
            'phasedReleaseState',
            'startDate',
            'totalPauseDuration',
          ]),
        ),
      )
      .exactOptional(),
    'fields[ageRatingDeclarations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appStoreReviewDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appStoreVersionSubmissions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('appStoreVersion')),
      )
      .exactOptional(),
    'limit[appStoreVersionLocalizations]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: AppStoreVersionResponseSchema,
})

export const deleteV1AppStoreVersionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchV1AppStoreVersionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppStoreVersionUpdateRequestSchema,
  response: AppStoreVersionResponseSchema,
})

export const getV1AppStoreVersionsIdAgeRatingDeclarationHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[ageRatingDeclarations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AgeRatingDeclarationResponseSchema,
})

export const getV1AppStoreVersionsIdAppStoreReviewDetailHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appStoreReviewDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appStoreVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appStoreReviewAttachments]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appStoreReviewDetail',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['appStoreReviewAttachments', 'appStoreVersion'])),
      )
      .exactOptional(),
  }),
  response: AppStoreReviewDetailResponseSchema,
})

export const getV1AppStoreVersionsIdAppStoreVersionLocalizationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appStoreVersionLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: AppStoreVersionLocalizationsResponseSchema,
})

export const getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appStoreVersionPhasedReleases]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appStoreVersion',
            'currentDayNumber',
            'phasedReleaseState',
            'startDate',
            'totalPauseDuration',
          ]),
        ),
      )
      .exactOptional(),
  }),
  response: AppStoreVersionPhasedReleaseResponseSchema,
})

export const getV1AppStoreVersionsIdAppStoreVersionSubmissionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appStoreVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appStoreVersionSubmissions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('appStoreVersion')),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('appStoreVersion')),
      )
      .exactOptional(),
  }),
  response: AppStoreVersionSubmissionResponseSchema,
})

export const getV1AppStoreVersionsIdBuildHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BuildResponseSchema,
})

export const getV1AppStoreVersionsIdIdfaDeclarationHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[idfaDeclarations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appStoreVersion',
            'attributesActionWithPreviousAd',
            'attributesAppInstallationToPreviousAd',
            'honorsLimitedAdTracking',
            'servesAds',
          ]),
        ),
      )
      .exactOptional(),
  }),
  response: IdfaDeclarationResponseSchema,
})

export const getV1AppStoreVersionsIdRelationshipsBuildHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AppStoreVersionBuildLinkageResponseSchema,
})

export const patchV1AppStoreVersionsIdRelationshipsBuildHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppStoreVersionBuildLinkageRequestSchema,
})

export const getV1AppStoreVersionsIdRoutingAppCoverageHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[routingAppCoverages]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appStoreVersion',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      )
      .exactOptional(),
  }),
  response: RoutingAppCoverageResponseSchema,
})

export const getV1AppsHandler = defineHandler({
  query: z.object({
    'filter[appStoreVersions.appStoreState]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'filter[appStoreVersions.platform]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
      )
      .exactOptional(),
    'filter[bundleId]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[name]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[sku]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[appStoreVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[id]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'exists[gameCenterEnabledVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['bundleId', '-bundleId', 'name', '-name', 'sku', '-sku'])),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[betaGroups]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[perfPowerMetrics]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['deviceType', 'metricType', 'platform'])),
      )
      .exactOptional(),
    'fields[appInfos]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appPreOrders]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
      )
      .exactOptional(),
    'fields[preReleaseVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'builds', 'platform', 'version'])),
      )
      .exactOptional(),
    'fields[appPrices]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'priceTier'])),
      )
      .exactOptional(),
    'fields[inAppPurchases]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
      )
      .exactOptional(),
    'fields[betaAppReviewDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[territories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('currency')),
      )
      .exactOptional(),
    'fields[gameCenterEnabledVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString'])),
      )
      .exactOptional(),
    'fields[appStoreVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[betaAppLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'app',
            'description',
            'feedbackEmail',
            'locale',
            'marketingUrl',
            'privacyPolicyUrl',
            'tvOsPrivacyPolicy',
          ]),
        ),
      )
      .exactOptional(),
    'fields[betaLicenseAgreements]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['agreementText', 'app'])),
      )
      .exactOptional(),
    'fields[endUserLicenseAgreements]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['agreementText', 'app', 'territories'])),
      )
      .exactOptional(),
    'limit[appInfos]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[appStoreVersions]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[availableTerritories]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[betaAppLocalizations]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[betaGroups]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[builds]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[gameCenterEnabledVersions]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[inAppPurchases]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[preReleaseVersions]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[prices]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: AppsResponseSchema,
})

export const getV1AppsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[betaGroups]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[perfPowerMetrics]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['deviceType', 'metricType', 'platform'])),
      )
      .exactOptional(),
    'fields[appInfos]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appPreOrders]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
      )
      .exactOptional(),
    'fields[preReleaseVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'builds', 'platform', 'version'])),
      )
      .exactOptional(),
    'fields[appPrices]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'priceTier'])),
      )
      .exactOptional(),
    'fields[inAppPurchases]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
      )
      .exactOptional(),
    'fields[betaAppReviewDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[territories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('currency')),
      )
      .exactOptional(),
    'fields[gameCenterEnabledVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString'])),
      )
      .exactOptional(),
    'fields[appStoreVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[betaAppLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'app',
            'description',
            'feedbackEmail',
            'locale',
            'marketingUrl',
            'privacyPolicyUrl',
            'tvOsPrivacyPolicy',
          ]),
        ),
      )
      .exactOptional(),
    'fields[betaLicenseAgreements]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['agreementText', 'app'])),
      )
      .exactOptional(),
    'fields[endUserLicenseAgreements]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['agreementText', 'app', 'territories'])),
      )
      .exactOptional(),
    'limit[appInfos]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[appStoreVersions]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[availableTerritories]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[betaAppLocalizations]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[betaGroups]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[builds]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[gameCenterEnabledVersions]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[inAppPurchases]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[preReleaseVersions]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[prices]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: AppResponseSchema,
})

export const patchV1AppsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppUpdateRequestSchema,
  response: AppResponseSchema,
})

export const getV1AppsIdAppInfosHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[ageRatingDeclarations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appInfos]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appCategories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['parent', 'platforms', 'subcategories'])),
      )
      .exactOptional(),
    'fields[appInfoLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appInfo',
            'locale',
            'name',
            'privacyPolicyText',
            'privacyPolicyUrl',
            'subtitle',
          ]),
        ),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AppInfosResponseSchema,
})

export const getV1AppsIdAppStoreVersionsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'filter[appStoreState]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'filter[platform]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
      )
      .exactOptional(),
    'filter[versionString]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[id]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'fields[idfaDeclarations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appStoreVersion',
            'attributesActionWithPreviousAd',
            'attributesAppInstallationToPreviousAd',
            'honorsLimitedAdTracking',
            'servesAds',
          ]),
        ),
      )
      .exactOptional(),
    'fields[appStoreVersionLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[routingAppCoverages]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appStoreVersion',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      )
      .exactOptional(),
    'fields[appStoreVersionPhasedReleases]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appStoreVersion',
            'currentDayNumber',
            'phasedReleaseState',
            'startDate',
            'totalPauseDuration',
          ]),
        ),
      )
      .exactOptional(),
    'fields[ageRatingDeclarations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appStoreReviewDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appStoreVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appStoreVersionSubmissions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('appStoreVersion')),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AppStoreVersionsResponseSchema,
})

export const getV1AppsIdAvailableTerritoriesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[territories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('currency')),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: TerritoriesResponseSchema,
})

export const getV1AppsIdBetaAppLocalizationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaAppLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'app',
            'description',
            'feedbackEmail',
            'locale',
            'marketingUrl',
            'privacyPolicyUrl',
            'tvOsPrivacyPolicy',
          ]),
        ),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BetaAppLocalizationsResponseSchema,
})

export const getV1AppsIdBetaAppReviewDetailHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaAppReviewDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BetaAppReviewDetailResponseSchema,
})

export const getV1AppsIdBetaGroupsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaGroups]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BetaGroupsResponseSchema,
})

export const getV1AppsIdBetaLicenseAgreementHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaLicenseAgreements]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['agreementText', 'app'])),
      )
      .exactOptional(),
  }),
  response: BetaLicenseAgreementResponseSchema,
})

export const getV1AppsIdBuildsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BuildsResponseSchema,
})

export const getV1AppsIdEndUserLicenseAgreementHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[endUserLicenseAgreements]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['agreementText', 'app', 'territories'])),
      )
      .exactOptional(),
  }),
  response: EndUserLicenseAgreementResponseSchema,
})

export const getV1AppsIdGameCenterEnabledVersionsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'filter[platform]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
      )
      .exactOptional(),
    'filter[versionString]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[id]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['versionString', '-versionString'])),
      )
      .exactOptional(),
    'fields[gameCenterEnabledVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString'])),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'compatibleVersions'])),
      )
      .exactOptional(),
  }),
  response: GameCenterEnabledVersionsResponseSchema,
})

export const getV1AppsIdInAppPurchasesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'filter[inAppPurchaseType]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
            'NON_CONSUMABLE',
            'CONSUMABLE',
            'NON_RENEWING_SUBSCRIPTION',
            'FREE_SUBSCRIPTION',
          ]),
        ),
      )
      .exactOptional(),
    'filter[canBeSubmitted]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'inAppPurchaseType',
            '-inAppPurchaseType',
            'productId',
            '-productId',
            'referenceName',
            '-referenceName',
          ]),
        ),
      )
      .exactOptional(),
    'fields[inAppPurchases]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('apps')),
      )
      .exactOptional(),
  }),
  response: InAppPurchasesResponseSchema,
})

export const getV1AppsIdPerfPowerMetricsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'filter[deviceType]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[metricType]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION']),
        ),
      )
      .exactOptional(),
    'filter[platform]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('IOS')),
      )
      .exactOptional(),
  }),
  response: PerfPowerMetricsResponseSchema,
})

export const getV1AppsIdPreOrderHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appPreOrders]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
      )
      .exactOptional(),
  }),
  response: AppPreOrderResponseSchema,
})

export const getV1AppsIdPreReleaseVersionsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[preReleaseVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'builds', 'platform', 'version'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: PreReleaseVersionsResponseSchema,
})

export const getV1AppsIdPricesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appPrices]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'priceTier'])),
      )
      .exactOptional(),
    'fields[appPriceTiers]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('pricePoints')),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'priceTier'])),
      )
      .exactOptional(),
  }),
  response: AppPricesResponseSchema,
})

export const deleteV1AppsIdRelationshipsBetaTestersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AppBetaTestersLinkagesRequestSchema,
})

export const getV1BetaAppLocalizationsHandler = defineHandler({
  query: z.object({
    'filter[locale]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[app]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'fields[betaAppLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'app',
            'description',
            'feedbackEmail',
            'locale',
            'marketingUrl',
            'privacyPolicyUrl',
            'tvOsPrivacyPolicy',
          ]),
        ),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('app')),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BetaAppLocalizationsResponseSchema,
})

export const postV1BetaAppLocalizationsHandler = defineHandler({
  json: BetaAppLocalizationCreateRequestSchema,
  response: BetaAppLocalizationResponseSchema,
})

export const getV1BetaAppLocalizationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaAppLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'app',
            'description',
            'feedbackEmail',
            'locale',
            'marketingUrl',
            'privacyPolicyUrl',
            'tvOsPrivacyPolicy',
          ]),
        ),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('app')),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BetaAppLocalizationResponseSchema,
})

export const deleteV1BetaAppLocalizationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchV1BetaAppLocalizationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BetaAppLocalizationUpdateRequestSchema,
  response: BetaAppLocalizationResponseSchema,
})

export const getV1BetaAppLocalizationsIdAppHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AppResponseSchema,
})

export const getV1BetaAppReviewDetailsHandler = defineHandler({
  query: z.object({
    'filter[app]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    'fields[betaAppReviewDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('app')),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BetaAppReviewDetailsResponseSchema,
})

export const getV1BetaAppReviewDetailsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaAppReviewDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('app')),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BetaAppReviewDetailResponseSchema,
})

export const patchV1BetaAppReviewDetailsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BetaAppReviewDetailUpdateRequestSchema,
  response: BetaAppReviewDetailResponseSchema,
})

export const getV1BetaAppReviewDetailsIdAppHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AppResponseSchema,
})

export const getV1BetaAppReviewSubmissionsHandler = defineHandler({
  query: z.object({
    'filter[betaReviewState]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'])),
      )
      .exactOptional(),
    'filter[build]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    'fields[betaAppReviewSubmissions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['betaReviewState', 'build'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('build')),
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BetaAppReviewSubmissionsResponseSchema,
})

export const postV1BetaAppReviewSubmissionsHandler = defineHandler({
  json: BetaAppReviewSubmissionCreateRequestSchema,
  response: BetaAppReviewSubmissionResponseSchema,
})

export const getV1BetaAppReviewSubmissionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaAppReviewSubmissions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['betaReviewState', 'build'])),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('build')),
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BetaAppReviewSubmissionResponseSchema,
})

export const getV1BetaAppReviewSubmissionsIdBuildHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BuildResponseSchema,
})

export const getV1BetaBuildLocalizationsHandler = defineHandler({
  query: z.object({
    'filter[locale]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[build]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'fields[betaBuildLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['build', 'locale', 'whatsNew'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('build')),
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BetaBuildLocalizationsResponseSchema,
})

export const postV1BetaBuildLocalizationsHandler = defineHandler({
  json: BetaBuildLocalizationCreateRequestSchema,
  response: BetaBuildLocalizationResponseSchema,
})

export const getV1BetaBuildLocalizationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaBuildLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['build', 'locale', 'whatsNew'])),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('build')),
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BetaBuildLocalizationResponseSchema,
})

export const deleteV1BetaBuildLocalizationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchV1BetaBuildLocalizationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BetaBuildLocalizationUpdateRequestSchema,
  response: BetaBuildLocalizationResponseSchema,
})

export const getV1BetaBuildLocalizationsIdBuildHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BuildResponseSchema,
})

export const getV1BetaGroupsHandler = defineHandler({
  query: z.object({
    'filter[isInternalGroup]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[name]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[publicLink]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[publicLinkEnabled]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[publicLinkLimitEnabled]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[app]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[id]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[betaGroups]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'betaTesters', 'builds'])),
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[betaTesters]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['apps', 'betaGroups', 'builds', 'email', 'firstName', 'inviteType', 'lastName']),
        ),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[betaTesters]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[builds]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(1000),
      )
      .exactOptional(),
  }),
  response: BetaGroupsResponseSchema,
})

export const postV1BetaGroupsHandler = defineHandler({
  json: BetaGroupCreateRequestSchema,
  response: BetaGroupResponseSchema,
})

export const getV1BetaGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaGroups]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'betaTesters', 'builds'])),
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[betaTesters]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['apps', 'betaGroups', 'builds', 'email', 'firstName', 'inviteType', 'lastName']),
        ),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[betaTesters]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[builds]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(1000),
      )
      .exactOptional(),
  }),
  response: BetaGroupResponseSchema,
})

export const deleteV1BetaGroupsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchV1BetaGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BetaGroupUpdateRequestSchema,
  response: BetaGroupResponseSchema,
})

export const getV1BetaGroupsIdAppHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AppResponseSchema,
})

export const getV1BetaGroupsIdBetaTestersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaTesters]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['apps', 'betaGroups', 'builds', 'email', 'firstName', 'inviteType', 'lastName']),
        ),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BetaTestersResponseSchema,
})

export const getV1BetaGroupsIdBuildsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BuildsResponseSchema,
})

export const getV1BetaGroupsIdRelationshipsBetaTestersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BetaGroupBetaTestersLinkagesResponseSchema,
})

export const postV1BetaGroupsIdRelationshipsBetaTestersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BetaGroupBetaTestersLinkagesRequestSchema,
})

export const deleteV1BetaGroupsIdRelationshipsBetaTestersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BetaGroupBetaTestersLinkagesRequestSchema,
})

export const getV1BetaGroupsIdRelationshipsBuildsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BetaGroupBuildsLinkagesResponseSchema,
})

export const postV1BetaGroupsIdRelationshipsBuildsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BetaGroupBuildsLinkagesRequestSchema,
})

export const deleteV1BetaGroupsIdRelationshipsBuildsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BetaGroupBuildsLinkagesRequestSchema,
})

export const getV1BetaLicenseAgreementsHandler = defineHandler({
  query: z.object({
    'filter[app]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'fields[betaLicenseAgreements]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['agreementText', 'app'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('app')),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BetaLicenseAgreementsResponseSchema,
})

export const getV1BetaLicenseAgreementsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaLicenseAgreements]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['agreementText', 'app'])),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('app')),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BetaLicenseAgreementResponseSchema,
})

export const patchV1BetaLicenseAgreementsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BetaLicenseAgreementUpdateRequestSchema,
  response: BetaLicenseAgreementResponseSchema,
})

export const getV1BetaLicenseAgreementsIdAppHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AppResponseSchema,
})

export const postV1BetaTesterInvitationsHandler = defineHandler({
  json: BetaTesterInvitationCreateRequestSchema,
  response: BetaTesterInvitationResponseSchema,
})

export const getV1BetaTestersHandler = defineHandler({
  query: z.object({
    'filter[email]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[firstName]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[inviteType]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['EMAIL', 'PUBLIC_LINK'])),
      )
      .exactOptional(),
    'filter[lastName]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[betaGroups]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[betaTesters]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['apps', 'betaGroups', 'builds', 'email', 'firstName', 'inviteType', 'lastName']),
        ),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['apps', 'betaGroups', 'builds'])),
      )
      .exactOptional(),
    'fields[betaGroups]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[apps]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[betaGroups]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[builds]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: BetaTestersResponseSchema,
})

export const postV1BetaTestersHandler = defineHandler({
  json: BetaTesterCreateRequestSchema,
  response: BetaTesterResponseSchema,
})

export const getV1BetaTestersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaTesters]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['apps', 'betaGroups', 'builds', 'email', 'firstName', 'inviteType', 'lastName']),
        ),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['apps', 'betaGroups', 'builds'])),
      )
      .exactOptional(),
    'fields[betaGroups]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[apps]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[betaGroups]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[builds]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: BetaTesterResponseSchema,
})

export const deleteV1BetaTestersIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getV1BetaTestersIdAppsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: AppsResponseSchema,
})

export const getV1BetaTestersIdBetaGroupsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaGroups]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BetaGroupsResponseSchema,
})

export const getV1BetaTestersIdBuildsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BuildsResponseSchema,
})

export const getV1BetaTestersIdRelationshipsAppsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BetaTesterAppsLinkagesResponseSchema,
})

export const deleteV1BetaTestersIdRelationshipsAppsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BetaTesterAppsLinkagesRequestSchema,
})

export const getV1BetaTestersIdRelationshipsBetaGroupsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BetaTesterBetaGroupsLinkagesResponseSchema,
})

export const postV1BetaTestersIdRelationshipsBetaGroupsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BetaTesterBetaGroupsLinkagesRequestSchema,
})

export const deleteV1BetaTestersIdRelationshipsBetaGroupsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BetaTesterBetaGroupsLinkagesRequestSchema,
})

export const getV1BetaTestersIdRelationshipsBuildsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BetaTesterBuildsLinkagesResponseSchema,
})

export const postV1BetaTestersIdRelationshipsBuildsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BetaTesterBuildsLinkagesRequestSchema,
})

export const deleteV1BetaTestersIdRelationshipsBuildsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BetaTesterBuildsLinkagesRequestSchema,
})

export const getV1BuildBetaDetailsHandler = defineHandler({
  query: z.object({
    'filter[build]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[id]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'fields[buildBetaDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('build')),
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BuildBetaDetailsResponseSchema,
})

export const getV1BuildBetaDetailsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[buildBetaDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState'])),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('build')),
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BuildBetaDetailResponseSchema,
})

export const patchV1BuildBetaDetailsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BuildBetaDetailUpdateRequestSchema,
  response: BuildBetaDetailResponseSchema,
})

export const getV1BuildBetaDetailsIdBuildHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: BuildResponseSchema,
})

export const postV1BuildBetaNotificationsHandler = defineHandler({
  json: BuildBetaNotificationCreateRequestSchema,
  response: BuildBetaNotificationResponseSchema,
})

export const getV1BuildsHandler = defineHandler({
  query: z.object({
    'filter[betaAppReviewSubmission.betaReviewState]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'])),
      )
      .exactOptional(),
    'filter[expired]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[preReleaseVersion.platform]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
      )
      .exactOptional(),
    'filter[preReleaseVersion.version]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[processingState]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
      )
      .exactOptional(),
    'filter[usesNonExemptEncryption]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[version]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[app]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[appStoreVersion]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[betaGroups]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[preReleaseVersion]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[id]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'preReleaseVersion',
            '-preReleaseVersion',
            'uploadedDate',
            '-uploadedDate',
            'version',
            '-version',
          ]),
        ),
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appEncryptionDeclarations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[betaAppReviewSubmissions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['betaReviewState', 'build'])),
      )
      .exactOptional(),
    'fields[buildBetaDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState'])),
      )
      .exactOptional(),
    'fields[buildIcons]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['iconAsset', 'iconType'])),
      )
      .exactOptional(),
    'fields[perfPowerMetrics]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['deviceType', 'metricType', 'platform'])),
      )
      .exactOptional(),
    'fields[preReleaseVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'builds', 'platform', 'version'])),
      )
      .exactOptional(),
    'fields[appStoreVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[diagnosticSignatures]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['diagnosticType', 'logs', 'signature', 'weight'])),
      )
      .exactOptional(),
    'fields[betaTesters]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['apps', 'betaGroups', 'builds', 'email', 'firstName', 'inviteType', 'lastName']),
        ),
      )
      .exactOptional(),
    'fields[betaBuildLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['build', 'locale', 'whatsNew'])),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[betaBuildLocalizations]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[icons]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[individualTesters]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: BuildsResponseSchema,
})

export const getV1BuildsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[appEncryptionDeclarations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[betaAppReviewSubmissions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['betaReviewState', 'build'])),
      )
      .exactOptional(),
    'fields[buildBetaDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState'])),
      )
      .exactOptional(),
    'fields[buildIcons]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['iconAsset', 'iconType'])),
      )
      .exactOptional(),
    'fields[perfPowerMetrics]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['deviceType', 'metricType', 'platform'])),
      )
      .exactOptional(),
    'fields[preReleaseVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'builds', 'platform', 'version'])),
      )
      .exactOptional(),
    'fields[appStoreVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[diagnosticSignatures]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['diagnosticType', 'logs', 'signature', 'weight'])),
      )
      .exactOptional(),
    'fields[betaTesters]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['apps', 'betaGroups', 'builds', 'email', 'firstName', 'inviteType', 'lastName']),
        ),
      )
      .exactOptional(),
    'fields[betaBuildLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['build', 'locale', 'whatsNew'])),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[betaBuildLocalizations]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[icons]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[individualTesters]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: BuildResponseSchema,
})

export const patchV1BuildsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BuildUpdateRequestSchema,
  response: BuildResponseSchema,
})

export const getV1BuildsIdAppHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AppResponseSchema,
})

export const getV1BuildsIdAppEncryptionDeclarationHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appEncryptionDeclarations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AppEncryptionDeclarationResponseSchema,
})

export const getV1BuildsIdAppStoreVersionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[appStoreVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AppStoreVersionResponseSchema,
})

export const getV1BuildsIdBetaAppReviewSubmissionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaAppReviewSubmissions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['betaReviewState', 'build'])),
      )
      .exactOptional(),
  }),
  response: BetaAppReviewSubmissionResponseSchema,
})

export const getV1BuildsIdBetaBuildLocalizationsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaBuildLocalizations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['build', 'locale', 'whatsNew'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BetaBuildLocalizationsResponseSchema,
})

export const getV1BuildsIdBuildBetaDetailHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[buildBetaDetails]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['autoNotifyEnabled', 'build', 'externalBuildState', 'internalBuildState'])),
      )
      .exactOptional(),
  }),
  response: BuildBetaDetailResponseSchema,
})

export const getV1BuildsIdDiagnosticSignaturesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'filter[diagnosticType]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('DISK_WRITES')),
      )
      .exactOptional(),
    'fields[diagnosticSignatures]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['diagnosticType', 'logs', 'signature', 'weight'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: DiagnosticSignaturesResponseSchema,
})

export const getV1BuildsIdIconsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[buildIcons]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['iconAsset', 'iconType'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BuildIconsResponseSchema,
})

export const getV1BuildsIdIndividualTestersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[betaTesters]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['apps', 'betaGroups', 'builds', 'email', 'firstName', 'inviteType', 'lastName']),
        ),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BetaTestersResponseSchema,
})

export const getV1BuildsIdPerfPowerMetricsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'filter[deviceType]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[metricType]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION']),
        ),
      )
      .exactOptional(),
    'filter[platform]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('IOS')),
      )
      .exactOptional(),
  }),
  response: PerfPowerMetricsResponseSchema,
})

export const getV1BuildsIdPreReleaseVersionHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[preReleaseVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'builds', 'platform', 'version'])),
      )
      .exactOptional(),
  }),
  response: PrereleaseVersionResponseSchema,
})

export const getV1BuildsIdRelationshipsAppEncryptionDeclarationHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BuildAppEncryptionDeclarationLinkageResponseSchema,
})

export const patchV1BuildsIdRelationshipsAppEncryptionDeclarationHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BuildAppEncryptionDeclarationLinkageRequestSchema,
})

export const postV1BuildsIdRelationshipsBetaGroupsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BuildBetaGroupsLinkagesRequestSchema,
})

export const deleteV1BuildsIdRelationshipsBetaGroupsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BuildBetaGroupsLinkagesRequestSchema,
})

export const getV1BuildsIdRelationshipsIndividualTestersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BuildIndividualTestersLinkagesResponseSchema,
})

export const postV1BuildsIdRelationshipsIndividualTestersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BuildIndividualTestersLinkagesRequestSchema,
})

export const deleteV1BuildsIdRelationshipsIndividualTestersHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BuildIndividualTestersLinkagesRequestSchema,
})

export const postV1BundleIdCapabilitiesHandler = defineHandler({
  json: BundleIdCapabilityCreateRequestSchema,
  response: BundleIdCapabilityResponseSchema,
})

export const deleteV1BundleIdCapabilitiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchV1BundleIdCapabilitiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BundleIdCapabilityUpdateRequestSchema,
  response: BundleIdCapabilityResponseSchema,
})

export const getV1BundleIdsHandler = defineHandler({
  query: z.object({
    'filter[identifier]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[name]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[platform]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['IOS', 'MAC_OS'])),
      )
      .exactOptional(),
    'filter[seedId]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[id]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[bundleIds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'app',
            'bundleIdCapabilities',
            'identifier',
            'name',
            'platform',
            'profiles',
            'seedId',
          ]),
        ),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'bundleIdCapabilities', 'profiles'])),
      )
      .exactOptional(),
    'fields[bundleIdCapabilities]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['bundleId', 'capabilityType', 'settings'])),
      )
      .exactOptional(),
    'fields[profiles]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[bundleIdCapabilities]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[profiles]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: BundleIdsResponseSchema,
})

export const postV1BundleIdsHandler = defineHandler({
  json: BundleIdCreateRequestSchema,
  response: BundleIdResponseSchema,
})

export const getV1BundleIdsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[bundleIds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'app',
            'bundleIdCapabilities',
            'identifier',
            'name',
            'platform',
            'profiles',
            'seedId',
          ]),
        ),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'bundleIdCapabilities', 'profiles'])),
      )
      .exactOptional(),
    'fields[bundleIdCapabilities]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['bundleId', 'capabilityType', 'settings'])),
      )
      .exactOptional(),
    'fields[profiles]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[bundleIdCapabilities]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[profiles]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: BundleIdResponseSchema,
})

export const deleteV1BundleIdsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchV1BundleIdsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: BundleIdUpdateRequestSchema,
  response: BundleIdResponseSchema,
})

export const getV1BundleIdsIdAppHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AppResponseSchema,
})

export const getV1BundleIdsIdBundleIdCapabilitiesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[bundleIdCapabilities]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['bundleId', 'capabilityType', 'settings'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BundleIdCapabilitiesResponseSchema,
})

export const getV1BundleIdsIdProfilesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[profiles]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: ProfilesResponseSchema,
})

export const getV1CertificatesHandler = defineHandler({
  query: z.object({
    'filter[certificateType]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'filter[displayName]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[serialNumber]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[id]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[certificates]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: CertificatesResponseSchema,
})

export const postV1CertificatesHandler = defineHandler({
  json: CertificateCreateRequestSchema,
  response: CertificateResponseSchema,
})

export const getV1CertificatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[certificates]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: CertificateResponseSchema,
})

export const deleteV1CertificatesIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getV1DevicesHandler = defineHandler({
  query: z.object({
    'filter[name]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[platform]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['IOS', 'MAC_OS'])),
      )
      .exactOptional(),
    'filter[status]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ENABLED', 'DISABLED'])),
      )
      .exactOptional(),
    'filter[udid]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[id]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[devices]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
        ),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: DevicesResponseSchema,
})

export const postV1DevicesHandler = defineHandler({
  json: DeviceCreateRequestSchema,
  response: DeviceResponseSchema,
})

export const getV1DevicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[devices]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
        ),
      )
      .exactOptional(),
  }),
  response: DeviceResponseSchema,
})

export const patchV1DevicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: DeviceUpdateRequestSchema,
  response: DeviceResponseSchema,
})

export const getV1DiagnosticSignaturesIdLogsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: DiagnosticLogsResponseSchema,
})

export const postV1EndUserLicenseAgreementsHandler = defineHandler({
  json: EndUserLicenseAgreementCreateRequestSchema,
  response: EndUserLicenseAgreementResponseSchema,
})

export const getV1EndUserLicenseAgreementsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[endUserLicenseAgreements]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['agreementText', 'app', 'territories'])),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'territories'])),
      )
      .exactOptional(),
    'fields[territories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('currency')),
      )
      .exactOptional(),
    'limit[territories]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: EndUserLicenseAgreementResponseSchema,
})

export const deleteV1EndUserLicenseAgreementsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchV1EndUserLicenseAgreementsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: EndUserLicenseAgreementUpdateRequestSchema,
  response: EndUserLicenseAgreementResponseSchema,
})

export const getV1EndUserLicenseAgreementsIdTerritoriesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[territories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('currency')),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: TerritoriesResponseSchema,
})

export const getV1FinanceReportsHandler = defineHandler({
  query: z.object({
    'filter[regionCode]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    'filter[reportDate]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    'filter[reportType]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['FINANCIAL', 'FINANCE_DETAIL'])),
    ),
    'filter[vendorNumber]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
})

export const getV1GameCenterEnabledVersionsIdCompatibleVersionsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'filter[platform]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
      )
      .exactOptional(),
    'filter[versionString]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[app]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[id]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['versionString', '-versionString'])),
      )
      .exactOptional(),
    'fields[gameCenterEnabledVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'compatibleVersions', 'iconAsset', 'platform', 'versionString'])),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'compatibleVersions'])),
      )
      .exactOptional(),
  }),
  response: GameCenterEnabledVersionsResponseSchema,
})

export const getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler = defineHandler(
  {
    param: z.object({ id: z.string() }),
    query: z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .exactOptional(),
    }),
    response: GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema,
  },
)

export const postV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler =
  defineHandler({
    param: z.object({ id: z.string() }),
    json: GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema,
  })

export const deleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler =
  defineHandler({
    param: z.object({ id: z.string() }),
    json: GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema,
  })

export const patchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler =
  defineHandler({
    param: z.object({ id: z.string() }),
    json: GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema,
  })

export const postV1IdfaDeclarationsHandler = defineHandler({
  json: IdfaDeclarationCreateRequestSchema,
  response: IdfaDeclarationResponseSchema,
})

export const deleteV1IdfaDeclarationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchV1IdfaDeclarationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: IdfaDeclarationUpdateRequestSchema,
  response: IdfaDeclarationResponseSchema,
})

export const getV1InAppPurchasesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[inAppPurchases]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state'])),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('apps')),
      )
      .exactOptional(),
    'limit[apps]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: InAppPurchaseResponseSchema,
})

export const getV1PreReleaseVersionsHandler = defineHandler({
  query: z.object({
    'filter[builds.expired]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[builds.processingState]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
      )
      .exactOptional(),
    'filter[platform]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['IOS', 'MAC_OS', 'TV_OS'])),
      )
      .exactOptional(),
    'filter[version]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[app]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['version', '-version'])),
      )
      .exactOptional(),
    'fields[preReleaseVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'builds', 'platform', 'version'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'builds'])),
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[builds]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: PreReleaseVersionsResponseSchema,
})

export const getV1PreReleaseVersionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[preReleaseVersions]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'builds', 'platform', 'version'])),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['app', 'builds'])),
      )
      .exactOptional(),
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[builds]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: PrereleaseVersionResponseSchema,
})

export const getV1PreReleaseVersionsIdAppHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: AppResponseSchema,
})

export const getV1PreReleaseVersionsIdBuildsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[builds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: BuildsResponseSchema,
})

export const getV1ProfilesHandler = defineHandler({
  query: z.object({
    'filter[name]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[profileState]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ACTIVE', 'INVALID'])),
      )
      .exactOptional(),
    'filter[profileType]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'filter[id]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[profiles]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['bundleId', 'certificates', 'devices'])),
      )
      .exactOptional(),
    'fields[certificates]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[devices]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
        ),
      )
      .exactOptional(),
    'fields[bundleIds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'app',
            'bundleIdCapabilities',
            'identifier',
            'name',
            'platform',
            'profiles',
            'seedId',
          ]),
        ),
      )
      .exactOptional(),
    'limit[certificates]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[devices]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: ProfilesResponseSchema,
})

export const postV1ProfilesHandler = defineHandler({
  json: ProfileCreateRequestSchema,
  response: ProfileResponseSchema,
})

export const getV1ProfilesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[profiles]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['bundleId', 'certificates', 'devices'])),
      )
      .exactOptional(),
    'fields[certificates]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'fields[devices]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
        ),
      )
      .exactOptional(),
    'fields[bundleIds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'app',
            'bundleIdCapabilities',
            'identifier',
            'name',
            'platform',
            'profiles',
            'seedId',
          ]),
        ),
      )
      .exactOptional(),
    'limit[certificates]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
    'limit[devices]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: ProfileResponseSchema,
})

export const deleteV1ProfilesIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getV1ProfilesIdBundleIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[bundleIds]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'app',
            'bundleIdCapabilities',
            'identifier',
            'name',
            'platform',
            'profiles',
            'seedId',
          ]),
        ),
      )
      .exactOptional(),
  }),
  response: BundleIdResponseSchema,
})

export const getV1ProfilesIdCertificatesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[certificates]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: CertificatesResponseSchema,
})

export const getV1ProfilesIdDevicesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[devices]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['addedDate', 'deviceClass', 'model', 'name', 'platform', 'status', 'udid']),
        ),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: DevicesResponseSchema,
})

export const postV1RoutingAppCoveragesHandler = defineHandler({
  json: RoutingAppCoverageCreateRequestSchema,
  response: RoutingAppCoverageResponseSchema,
})

export const getV1RoutingAppCoveragesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[routingAppCoverages]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'appStoreVersion',
            'assetDeliveryState',
            'fileName',
            'fileSize',
            'sourceFileChecksum',
            'uploadOperations',
            'uploaded',
          ]),
        ),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('appStoreVersion')),
      )
      .exactOptional(),
  }),
  response: RoutingAppCoverageResponseSchema,
})

export const deleteV1RoutingAppCoveragesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const patchV1RoutingAppCoveragesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: RoutingAppCoverageUpdateRequestSchema,
  response: RoutingAppCoverageResponseSchema,
})

export const getV1SalesReportsHandler = defineHandler({
  query: z.object({
    'filter[frequency]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'])),
    ),
    'filter[reportDate]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[reportSubType]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['SUMMARY', 'DETAILED', 'OPT_IN'])),
    ),
    'filter[reportType]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.enum([
          'SALES',
          'PRE_ORDER',
          'NEWSSTAND',
          'SUBSCRIPTION',
          'SUBSCRIPTION_EVENT',
          'SUBSCRIBER',
        ]),
      ),
    ),
    'filter[vendorNumber]': z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    'filter[version]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getV1TerritoriesHandler = defineHandler({
  query: z.object({
    'fields[territories]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('currency')),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: TerritoriesResponseSchema,
})

export const getV1UserInvitationsHandler = defineHandler({
  query: z.object({
    'filter[email]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[roles]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'filter[visibleApps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['email', '-email', 'lastName', '-lastName'])),
      )
      .exactOptional(),
    'fields[userInvitations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('visibleApps')),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[visibleApps]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: UserInvitationsResponseSchema,
})

export const postV1UserInvitationsHandler = defineHandler({
  json: UserInvitationCreateRequestSchema,
  response: UserInvitationResponseSchema,
})

export const getV1UserInvitationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[userInvitations]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('visibleApps')),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[visibleApps]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: UserInvitationResponseSchema,
})

export const deleteV1UserInvitationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getV1UserInvitationsIdVisibleAppsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: AppsResponseSchema,
})

export const getV1UsersHandler = defineHandler({
  query: z.object({
    'filter[roles]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'filter[username]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[visibleApps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['lastName', '-lastName', 'username', '-username'])),
      )
      .exactOptional(),
    'fields[users]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'allAppsVisible',
            'firstName',
            'lastName',
            'provisioningAllowed',
            'roles',
            'username',
            'visibleApps',
          ]),
        ),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('visibleApps')),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[visibleApps]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: UsersResponseSchema,
})

export const getV1UsersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[users]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'allAppsVisible',
            'firstName',
            'lastName',
            'provisioningAllowed',
            'roles',
            'username',
            'visibleApps',
          ]),
        ),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('visibleApps')),
      )
      .exactOptional(),
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    'limit[visibleApps]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(50),
      )
      .exactOptional(),
  }),
  response: UserResponseSchema,
})

export const deleteV1UsersIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchV1UsersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UserUpdateRequestSchema,
  response: UserResponseSchema,
})

export const getV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: UserVisibleAppsLinkagesResponseSchema,
})

export const postV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UserVisibleAppsLinkagesRequestSchema,
})

export const deleteV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UserVisibleAppsLinkagesRequestSchema,
})

export const patchV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UserVisibleAppsLinkagesRequestSchema,
})

export const getV1UsersIdVisibleAppsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    'fields[apps]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(200),
      )
      .exactOptional(),
  }),
  response: AppsResponseSchema,
})
