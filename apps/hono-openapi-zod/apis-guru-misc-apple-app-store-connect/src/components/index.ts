import * as z from 'zod'

export const KidsAgeBandSchema = z
  .enum(['FIVE_AND_UNDER', 'SIX_TO_EIGHT', 'NINE_TO_ELEVEN'])
  .meta({ ref: 'KidsAgeBand' })

export type KidsAgeBand = z.infer<typeof KidsAgeBandSchema>

export const ResourceLinksSchema = z.object({ self: z.string() }).meta({ ref: 'ResourceLinks' })

export type ResourceLinks = z.infer<typeof ResourceLinksSchema>

export const AgeRatingDeclarationSchema = z
  .object({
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
  .meta({ ref: 'AgeRatingDeclaration' })

export type AgeRatingDeclaration = z.infer<typeof AgeRatingDeclarationSchema>

export const DocumentLinksSchema = z.object({ self: z.string() }).meta({ ref: 'DocumentLinks' })

export type DocumentLinks = z.infer<typeof DocumentLinksSchema>

export const AgeRatingDeclarationResponseSchema = z
  .object({ data: AgeRatingDeclarationSchema, links: DocumentLinksSchema })
  .meta({ ref: 'AgeRatingDeclarationResponse' })

export type AgeRatingDeclarationResponse = z.infer<typeof AgeRatingDeclarationResponseSchema>

export const AgeRatingDeclarationUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'AgeRatingDeclarationUpdateRequest' })

export type AgeRatingDeclarationUpdateRequest = z.infer<
  typeof AgeRatingDeclarationUpdateRequestSchema
>

export const PagingInformationSchema = z
  .object({ paging: z.object({ limit: z.int(), total: z.int() }) })
  .meta({ ref: 'PagingInformation' })

export type PagingInformation = z.infer<typeof PagingInformationSchema>

export const AppSchema = z
  .object({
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
            data: z
              .array(z.object({ id: z.string(), type: z.literal('appInfos') }))
              .exactOptional(),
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
            data: z
              .array(z.object({ id: z.string(), type: z.literal('appPrices') }))
              .exactOptional(),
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
  .meta({ ref: 'App' })

export type App = z.infer<typeof AppSchema>

export const AppBetaTestersLinkagesRequestSchema = z
  .object({ data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })) })
  .meta({ ref: 'AppBetaTestersLinkagesRequest' })

export type AppBetaTestersLinkagesRequest = z.infer<typeof AppBetaTestersLinkagesRequestSchema>

export const PlatformSchema = z.enum(['IOS', 'MAC_OS', 'TV_OS']).meta({ ref: 'Platform' })

export type Platform = z.infer<typeof PlatformSchema>

export const AppCategorySchema = z
  .object({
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
  .meta({ ref: 'AppCategory' })

export type AppCategory = z.infer<typeof AppCategorySchema>

export const PagedDocumentLinksSchema = z
  .object({ first: z.string().exactOptional(), next: z.string().exactOptional(), self: z.string() })
  .meta({ ref: 'PagedDocumentLinks' })

export type PagedDocumentLinks = z.infer<typeof PagedDocumentLinksSchema>

export const AppCategoriesResponseSchema = z
  .object({
    data: z.array(AppCategorySchema),
    included: z.array(z.xor([AppCategorySchema, AppCategorySchema])).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'AppCategoriesResponse' })

export type AppCategoriesResponse = z.infer<typeof AppCategoriesResponseSchema>

export const AppCategoryResponseSchema = z
  .object({
    data: AppCategorySchema,
    included: z.array(z.xor([AppCategorySchema, AppCategorySchema])).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'AppCategoryResponse' })

export type AppCategoryResponse = z.infer<typeof AppCategoryResponseSchema>

export const AppEncryptionDeclarationStateSchema = z
  .enum(['IN_REVIEW', 'APPROVED', 'REJECTED', 'INVALID', 'EXPIRED'])
  .meta({ ref: 'AppEncryptionDeclarationState' })

export type AppEncryptionDeclarationState = z.infer<typeof AppEncryptionDeclarationStateSchema>

export const AppEncryptionDeclarationSchema = z
  .object({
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
  .meta({ ref: 'AppEncryptionDeclaration' })

export type AppEncryptionDeclaration = z.infer<typeof AppEncryptionDeclarationSchema>

export const AppEncryptionDeclarationBuildsLinkagesRequestSchema = z
  .object({ data: z.array(z.object({ id: z.string(), type: z.literal('builds') })) })
  .meta({ ref: 'AppEncryptionDeclarationBuildsLinkagesRequest' })

export type AppEncryptionDeclarationBuildsLinkagesRequest = z.infer<
  typeof AppEncryptionDeclarationBuildsLinkagesRequestSchema
>

export const AppEncryptionDeclarationResponseSchema = z
  .object({
    data: AppEncryptionDeclarationSchema,
    included: z.array(AppSchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'AppEncryptionDeclarationResponse' })

export type AppEncryptionDeclarationResponse = z.infer<
  typeof AppEncryptionDeclarationResponseSchema
>

export const AppEncryptionDeclarationsResponseSchema = z
  .object({
    data: z.array(AppEncryptionDeclarationSchema),
    included: z.array(AppSchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'AppEncryptionDeclarationsResponse' })

export type AppEncryptionDeclarationsResponse = z.infer<
  typeof AppEncryptionDeclarationsResponseSchema
>

export const AppStoreAgeRatingSchema = z
  .enum(['FOUR_PLUS', 'NINE_PLUS', 'TWELVE_PLUS', 'SEVENTEEN_PLUS'])
  .meta({ ref: 'AppStoreAgeRating' })

export type AppStoreAgeRating = z.infer<typeof AppStoreAgeRatingSchema>

export const AppStoreVersionStateSchema = z
  .enum([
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
  .meta({ ref: 'AppStoreVersionState' })

export type AppStoreVersionState = z.infer<typeof AppStoreVersionStateSchema>

export const BrazilAgeRatingSchema = z
  .enum(['L', 'TEN', 'TWELVE', 'FOURTEEN', 'SIXTEEN', 'EIGHTEEN'])
  .meta({ ref: 'BrazilAgeRating' })

export type BrazilAgeRating = z.infer<typeof BrazilAgeRatingSchema>

export const AppInfoSchema = z
  .object({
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
  .meta({ ref: 'AppInfo' })

export type AppInfo = z.infer<typeof AppInfoSchema>

export const AppInfoLocalizationSchema = z
  .object({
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
  .meta({ ref: 'AppInfoLocalization' })

export type AppInfoLocalization = z.infer<typeof AppInfoLocalizationSchema>

export const AppInfoLocalizationCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppInfoLocalizationCreateRequest' })

export type AppInfoLocalizationCreateRequest = z.infer<
  typeof AppInfoLocalizationCreateRequestSchema
>

export const AppInfoLocalizationResponseSchema = z
  .object({ data: AppInfoLocalizationSchema, links: DocumentLinksSchema })
  .meta({ ref: 'AppInfoLocalizationResponse' })

export type AppInfoLocalizationResponse = z.infer<typeof AppInfoLocalizationResponseSchema>

export const AppInfoLocalizationUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppInfoLocalizationUpdateRequest' })

export type AppInfoLocalizationUpdateRequest = z.infer<
  typeof AppInfoLocalizationUpdateRequestSchema
>

export const AppInfoLocalizationsResponseSchema = z
  .object({
    data: z.array(AppInfoLocalizationSchema),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'AppInfoLocalizationsResponse' })

export type AppInfoLocalizationsResponse = z.infer<typeof AppInfoLocalizationsResponseSchema>

export const AppInfoResponseSchema = z
  .object({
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
  .meta({ ref: 'AppInfoResponse' })

export type AppInfoResponse = z.infer<typeof AppInfoResponseSchema>

export const AppInfoUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppInfoUpdateRequest' })

export type AppInfoUpdateRequest = z.infer<typeof AppInfoUpdateRequestSchema>

export const AppInfosResponseSchema = z
  .object({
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
  .meta({ ref: 'AppInfosResponse' })

export type AppInfosResponse = z.infer<typeof AppInfosResponseSchema>

export const AppMediaStateErrorSchema = z
  .object({ code: z.string().exactOptional(), description: z.string().exactOptional() })
  .meta({ ref: 'AppMediaStateError' })

export type AppMediaStateError = z.infer<typeof AppMediaStateErrorSchema>

export const AppMediaAssetStateSchema = z
  .object({
    errors: z.array(AppMediaStateErrorSchema).exactOptional(),
    state: z.enum(['AWAITING_UPLOAD', 'UPLOAD_COMPLETE', 'COMPLETE', 'FAILED']).exactOptional(),
    warnings: z.array(AppMediaStateErrorSchema).exactOptional(),
  })
  .meta({ ref: 'AppMediaAssetState' })

export type AppMediaAssetState = z.infer<typeof AppMediaAssetStateSchema>

export const AppPreOrderSchema = z
  .object({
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
  .meta({ ref: 'AppPreOrder' })

export type AppPreOrder = z.infer<typeof AppPreOrderSchema>

export const AppPreOrderCreateRequestSchema = z
  .object({
    data: z.object({
      attributes: z.object({ appReleaseDate: z.iso.date().exactOptional() }).exactOptional(),
      relationships: z.object({
        app: z.object({ data: z.object({ id: z.string(), type: z.literal('apps') }) }),
      }),
      type: z.literal('appPreOrders'),
    }),
  })
  .meta({ ref: 'AppPreOrderCreateRequest' })

export type AppPreOrderCreateRequest = z.infer<typeof AppPreOrderCreateRequestSchema>

export const AppPreOrderResponseSchema = z
  .object({ data: AppPreOrderSchema, links: DocumentLinksSchema })
  .meta({ ref: 'AppPreOrderResponse' })

export type AppPreOrderResponse = z.infer<typeof AppPreOrderResponseSchema>

export const AppPreOrderUpdateRequestSchema = z
  .object({
    data: z.object({
      attributes: z.object({ appReleaseDate: z.iso.date().exactOptional() }).exactOptional(),
      id: z.string(),
      type: z.literal('appPreOrders'),
    }),
  })
  .meta({ ref: 'AppPreOrderUpdateRequest' })

export type AppPreOrderUpdateRequest = z.infer<typeof AppPreOrderUpdateRequestSchema>

export const ImageAssetSchema = z
  .object({
    height: z.int().exactOptional(),
    templateUrl: z.string().exactOptional(),
    width: z.int().exactOptional(),
  })
  .meta({ ref: 'ImageAsset' })

export type ImageAsset = z.infer<typeof ImageAssetSchema>

export const UploadOperationHeaderSchema = z
  .object({ name: z.string().exactOptional(), value: z.string().exactOptional() })
  .meta({ ref: 'UploadOperationHeader' })

export type UploadOperationHeader = z.infer<typeof UploadOperationHeaderSchema>

export const UploadOperationSchema = z
  .object({
    length: z.int().exactOptional(),
    method: z.string().exactOptional(),
    offset: z.int().exactOptional(),
    requestHeaders: z.array(UploadOperationHeaderSchema).exactOptional(),
    url: z.string().exactOptional(),
  })
  .meta({ ref: 'UploadOperation' })

export type UploadOperation = z.infer<typeof UploadOperationSchema>

export const AppPreviewSchema = z
  .object({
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
  .meta({ ref: 'AppPreview' })

export type AppPreview = z.infer<typeof AppPreviewSchema>

export const AppPreviewCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppPreviewCreateRequest' })

export type AppPreviewCreateRequest = z.infer<typeof AppPreviewCreateRequestSchema>

export const AppPreviewResponseSchema = z
  .object({ data: AppPreviewSchema, links: DocumentLinksSchema })
  .meta({ ref: 'AppPreviewResponse' })

export type AppPreviewResponse = z.infer<typeof AppPreviewResponseSchema>

export const PreviewTypeSchema = z
  .enum([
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
  .meta({ ref: 'PreviewType' })

export type PreviewType = z.infer<typeof PreviewTypeSchema>

export const AppPreviewSetSchema = z
  .object({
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
  .meta({ ref: 'AppPreviewSet' })

export type AppPreviewSet = z.infer<typeof AppPreviewSetSchema>

export const AppPreviewSetAppPreviewsLinkagesRequestSchema = z
  .object({ data: z.array(z.object({ id: z.string(), type: z.literal('appPreviews') })) })
  .meta({ ref: 'AppPreviewSetAppPreviewsLinkagesRequest' })

export type AppPreviewSetAppPreviewsLinkagesRequest = z.infer<
  typeof AppPreviewSetAppPreviewsLinkagesRequestSchema
>

export const AppPreviewSetAppPreviewsLinkagesResponseSchema = z
  .object({
    data: z.array(z.object({ id: z.string(), type: z.literal('appPreviews') })),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'AppPreviewSetAppPreviewsLinkagesResponse' })

export type AppPreviewSetAppPreviewsLinkagesResponse = z.infer<
  typeof AppPreviewSetAppPreviewsLinkagesResponseSchema
>

export const AppPreviewSetCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppPreviewSetCreateRequest' })

export type AppPreviewSetCreateRequest = z.infer<typeof AppPreviewSetCreateRequestSchema>

export const AppPreviewSetResponseSchema = z
  .object({
    data: AppPreviewSetSchema,
    included: z.array(AppPreviewSchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'AppPreviewSetResponse' })

export type AppPreviewSetResponse = z.infer<typeof AppPreviewSetResponseSchema>

export const AppPreviewSetsResponseSchema = z
  .object({
    data: z.array(AppPreviewSetSchema),
    included: z.array(AppPreviewSchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'AppPreviewSetsResponse' })

export type AppPreviewSetsResponse = z.infer<typeof AppPreviewSetsResponseSchema>

export const AppPreviewUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppPreviewUpdateRequest' })

export type AppPreviewUpdateRequest = z.infer<typeof AppPreviewUpdateRequestSchema>

export const AppPreviewsResponseSchema = z
  .object({
    data: z.array(AppPreviewSchema),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'AppPreviewsResponse' })

export type AppPreviewsResponse = z.infer<typeof AppPreviewsResponseSchema>

export const AppPriceSchema = z
  .object({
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
  .meta({ ref: 'AppPrice' })

export type AppPrice = z.infer<typeof AppPriceSchema>

export const AppPricePointSchema = z
  .object({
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
  .meta({ ref: 'AppPricePoint' })

export type AppPricePoint = z.infer<typeof AppPricePointSchema>

export const TerritorySchema = z
  .object({
    attributes: z.object({ currency: z.string().exactOptional() }).exactOptional(),
    id: z.string(),
    links: ResourceLinksSchema,
    type: z.literal('territories'),
  })
  .meta({ ref: 'Territory' })

export type Territory = z.infer<typeof TerritorySchema>

export const AppPricePointResponseSchema = z
  .object({
    data: AppPricePointSchema,
    included: z.array(TerritorySchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'AppPricePointResponse' })

export type AppPricePointResponse = z.infer<typeof AppPricePointResponseSchema>

export const AppPricePointsResponseSchema = z
  .object({
    data: z.array(AppPricePointSchema),
    included: z.array(TerritorySchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'AppPricePointsResponse' })

export type AppPricePointsResponse = z.infer<typeof AppPricePointsResponseSchema>

export const AppPriceResponseSchema = z
  .object({ data: AppPriceSchema, links: DocumentLinksSchema })
  .meta({ ref: 'AppPriceResponse' })

export type AppPriceResponse = z.infer<typeof AppPriceResponseSchema>

export const AppPriceTierSchema = z
  .object({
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
  .meta({ ref: 'AppPriceTier' })

export type AppPriceTier = z.infer<typeof AppPriceTierSchema>

export const AppPriceTierResponseSchema = z
  .object({
    data: AppPriceTierSchema,
    included: z.array(AppPricePointSchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'AppPriceTierResponse' })

export type AppPriceTierResponse = z.infer<typeof AppPriceTierResponseSchema>

export const AppPriceTiersResponseSchema = z
  .object({
    data: z.array(AppPriceTierSchema),
    included: z.array(AppPricePointSchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'AppPriceTiersResponse' })

export type AppPriceTiersResponse = z.infer<typeof AppPriceTiersResponseSchema>

export const AppPricesResponseSchema = z
  .object({
    data: z.array(AppPriceSchema),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'AppPricesResponse' })

export type AppPricesResponse = z.infer<typeof AppPricesResponseSchema>

export const BetaGroupSchema = z
  .object({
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
  .meta({ ref: 'BetaGroup' })

export type BetaGroup = z.infer<typeof BetaGroupSchema>

export const AppStoreVersionSchema = z
  .object({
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
  .meta({ ref: 'AppStoreVersion' })

export type AppStoreVersion = z.infer<typeof AppStoreVersionSchema>

export const PrereleaseVersionSchema = z
  .object({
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
  .meta({ ref: 'PrereleaseVersion' })

export type PrereleaseVersion = z.infer<typeof PrereleaseVersionSchema>

export const BetaAppLocalizationSchema = z
  .object({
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
  .meta({ ref: 'BetaAppLocalization' })

export type BetaAppLocalization = z.infer<typeof BetaAppLocalizationSchema>

export const BuildSchema = z
  .object({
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
            data: z
              .object({ id: z.string(), type: z.literal('preReleaseVersions') })
              .exactOptional(),
            links: z
              .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('builds'),
  })
  .meta({ ref: 'Build' })

export type Build = z.infer<typeof BuildSchema>

export const BetaLicenseAgreementSchema = z
  .object({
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
  .meta({ ref: 'BetaLicenseAgreement' })

export type BetaLicenseAgreement = z.infer<typeof BetaLicenseAgreementSchema>

export const BetaAppReviewDetailSchema = z
  .object({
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
  .meta({ ref: 'BetaAppReviewDetail' })

export type BetaAppReviewDetail = z.infer<typeof BetaAppReviewDetailSchema>

export const EndUserLicenseAgreementSchema = z
  .object({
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
  .meta({ ref: 'EndUserLicenseAgreement' })

export type EndUserLicenseAgreement = z.infer<typeof EndUserLicenseAgreementSchema>

export const InAppPurchaseSchema = z
  .object({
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
  .meta({ ref: 'InAppPurchase' })

export type InAppPurchase = z.infer<typeof InAppPurchaseSchema>

export const GameCenterEnabledVersionSchema = z
  .object({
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
  .meta({ ref: 'GameCenterEnabledVersion' })

export type GameCenterEnabledVersion = z.infer<typeof GameCenterEnabledVersionSchema>

export const PerfPowerMetricSchema = z
  .object({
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
  .meta({ ref: 'PerfPowerMetric' })

export type PerfPowerMetric = z.infer<typeof PerfPowerMetricSchema>

export const AppResponseSchema = z
  .object({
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
  .meta({ ref: 'AppResponse' })

export type AppResponse = z.infer<typeof AppResponseSchema>

export const AppScreenshotSchema = z
  .object({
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
            data: z
              .object({ id: z.string(), type: z.literal('appScreenshotSets') })
              .exactOptional(),
            links: z
              .object({ related: z.string().exactOptional(), self: z.string().exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.literal('appScreenshots'),
  })
  .meta({ ref: 'AppScreenshot' })

export type AppScreenshot = z.infer<typeof AppScreenshotSchema>

export const AppScreenshotCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppScreenshotCreateRequest' })

export type AppScreenshotCreateRequest = z.infer<typeof AppScreenshotCreateRequestSchema>

export const AppScreenshotResponseSchema = z
  .object({ data: AppScreenshotSchema, links: DocumentLinksSchema })
  .meta({ ref: 'AppScreenshotResponse' })

export type AppScreenshotResponse = z.infer<typeof AppScreenshotResponseSchema>

export const ScreenshotDisplayTypeSchema = z
  .enum([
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
  .meta({ ref: 'ScreenshotDisplayType' })

export type ScreenshotDisplayType = z.infer<typeof ScreenshotDisplayTypeSchema>

export const AppScreenshotSetSchema = z
  .object({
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
  .meta({ ref: 'AppScreenshotSet' })

export type AppScreenshotSet = z.infer<typeof AppScreenshotSetSchema>

export const AppScreenshotSetAppScreenshotsLinkagesRequestSchema = z
  .object({ data: z.array(z.object({ id: z.string(), type: z.literal('appScreenshots') })) })
  .meta({ ref: 'AppScreenshotSetAppScreenshotsLinkagesRequest' })

export type AppScreenshotSetAppScreenshotsLinkagesRequest = z.infer<
  typeof AppScreenshotSetAppScreenshotsLinkagesRequestSchema
>

export const AppScreenshotSetAppScreenshotsLinkagesResponseSchema = z
  .object({
    data: z.array(z.object({ id: z.string(), type: z.literal('appScreenshots') })),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'AppScreenshotSetAppScreenshotsLinkagesResponse' })

export type AppScreenshotSetAppScreenshotsLinkagesResponse = z.infer<
  typeof AppScreenshotSetAppScreenshotsLinkagesResponseSchema
>

export const AppScreenshotSetCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppScreenshotSetCreateRequest' })

export type AppScreenshotSetCreateRequest = z.infer<typeof AppScreenshotSetCreateRequestSchema>

export const AppScreenshotSetResponseSchema = z
  .object({
    data: AppScreenshotSetSchema,
    included: z.array(AppScreenshotSchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'AppScreenshotSetResponse' })

export type AppScreenshotSetResponse = z.infer<typeof AppScreenshotSetResponseSchema>

export const AppScreenshotSetsResponseSchema = z
  .object({
    data: z.array(AppScreenshotSetSchema),
    included: z.array(AppScreenshotSchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'AppScreenshotSetsResponse' })

export type AppScreenshotSetsResponse = z.infer<typeof AppScreenshotSetsResponseSchema>

export const AppScreenshotUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppScreenshotUpdateRequest' })

export type AppScreenshotUpdateRequest = z.infer<typeof AppScreenshotUpdateRequestSchema>

export const AppScreenshotsResponseSchema = z
  .object({
    data: z.array(AppScreenshotSchema),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'AppScreenshotsResponse' })

export type AppScreenshotsResponse = z.infer<typeof AppScreenshotsResponseSchema>

export const AppStoreReviewAttachmentSchema = z
  .object({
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
  .meta({ ref: 'AppStoreReviewAttachment' })

export type AppStoreReviewAttachment = z.infer<typeof AppStoreReviewAttachmentSchema>

export const AppStoreReviewAttachmentCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppStoreReviewAttachmentCreateRequest' })

export type AppStoreReviewAttachmentCreateRequest = z.infer<
  typeof AppStoreReviewAttachmentCreateRequestSchema
>

export const AppStoreReviewAttachmentResponseSchema = z
  .object({ data: AppStoreReviewAttachmentSchema, links: DocumentLinksSchema })
  .meta({ ref: 'AppStoreReviewAttachmentResponse' })

export type AppStoreReviewAttachmentResponse = z.infer<
  typeof AppStoreReviewAttachmentResponseSchema
>

export const AppStoreReviewAttachmentUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppStoreReviewAttachmentUpdateRequest' })

export type AppStoreReviewAttachmentUpdateRequest = z.infer<
  typeof AppStoreReviewAttachmentUpdateRequestSchema
>

export const AppStoreReviewAttachmentsResponseSchema = z
  .object({
    data: z.array(AppStoreReviewAttachmentSchema),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'AppStoreReviewAttachmentsResponse' })

export type AppStoreReviewAttachmentsResponse = z.infer<
  typeof AppStoreReviewAttachmentsResponseSchema
>

export const AppStoreReviewDetailSchema = z
  .object({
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
  .meta({ ref: 'AppStoreReviewDetail' })

export type AppStoreReviewDetail = z.infer<typeof AppStoreReviewDetailSchema>

export const AppStoreReviewDetailCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppStoreReviewDetailCreateRequest' })

export type AppStoreReviewDetailCreateRequest = z.infer<
  typeof AppStoreReviewDetailCreateRequestSchema
>

export const AppStoreReviewDetailResponseSchema = z
  .object({
    data: AppStoreReviewDetailSchema,
    included: z.array(AppStoreReviewAttachmentSchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'AppStoreReviewDetailResponse' })

export type AppStoreReviewDetailResponse = z.infer<typeof AppStoreReviewDetailResponseSchema>

export const AppStoreReviewDetailUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppStoreReviewDetailUpdateRequest' })

export type AppStoreReviewDetailUpdateRequest = z.infer<
  typeof AppStoreReviewDetailUpdateRequestSchema
>

export const AppStoreVersionBuildLinkageRequestSchema = z
  .object({ data: z.object({ id: z.string(), type: z.literal('builds') }) })
  .meta({ ref: 'AppStoreVersionBuildLinkageRequest' })

export type AppStoreVersionBuildLinkageRequest = z.infer<
  typeof AppStoreVersionBuildLinkageRequestSchema
>

export const AppStoreVersionBuildLinkageResponseSchema = z
  .object({
    data: z.object({ id: z.string(), type: z.literal('builds') }),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'AppStoreVersionBuildLinkageResponse' })

export type AppStoreVersionBuildLinkageResponse = z.infer<
  typeof AppStoreVersionBuildLinkageResponseSchema
>

export const AppStoreVersionCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppStoreVersionCreateRequest' })

export type AppStoreVersionCreateRequest = z.infer<typeof AppStoreVersionCreateRequestSchema>

export const AppStoreVersionLocalizationSchema = z
  .object({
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
  .meta({ ref: 'AppStoreVersionLocalization' })

export type AppStoreVersionLocalization = z.infer<typeof AppStoreVersionLocalizationSchema>

export const AppStoreVersionLocalizationCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppStoreVersionLocalizationCreateRequest' })

export type AppStoreVersionLocalizationCreateRequest = z.infer<
  typeof AppStoreVersionLocalizationCreateRequestSchema
>

export const AppStoreVersionLocalizationResponseSchema = z
  .object({
    data: AppStoreVersionLocalizationSchema,
    included: z.array(z.xor([AppScreenshotSetSchema, AppPreviewSetSchema])).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'AppStoreVersionLocalizationResponse' })

export type AppStoreVersionLocalizationResponse = z.infer<
  typeof AppStoreVersionLocalizationResponseSchema
>

export const AppStoreVersionLocalizationUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppStoreVersionLocalizationUpdateRequest' })

export type AppStoreVersionLocalizationUpdateRequest = z.infer<
  typeof AppStoreVersionLocalizationUpdateRequestSchema
>

export const AppStoreVersionLocalizationsResponseSchema = z
  .object({
    data: z.array(AppStoreVersionLocalizationSchema),
    included: z.array(z.xor([AppScreenshotSetSchema, AppPreviewSetSchema])).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'AppStoreVersionLocalizationsResponse' })

export type AppStoreVersionLocalizationsResponse = z.infer<
  typeof AppStoreVersionLocalizationsResponseSchema
>

export const PhasedReleaseStateSchema = z
  .enum(['INACTIVE', 'ACTIVE', 'PAUSED', 'COMPLETE'])
  .meta({ ref: 'PhasedReleaseState' })

export type PhasedReleaseState = z.infer<typeof PhasedReleaseStateSchema>

export const AppStoreVersionPhasedReleaseSchema = z
  .object({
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
  .meta({ ref: 'AppStoreVersionPhasedRelease' })

export type AppStoreVersionPhasedRelease = z.infer<typeof AppStoreVersionPhasedReleaseSchema>

export const AppStoreVersionPhasedReleaseCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppStoreVersionPhasedReleaseCreateRequest' })

export type AppStoreVersionPhasedReleaseCreateRequest = z.infer<
  typeof AppStoreVersionPhasedReleaseCreateRequestSchema
>

export const AppStoreVersionPhasedReleaseResponseSchema = z
  .object({ data: AppStoreVersionPhasedReleaseSchema, links: DocumentLinksSchema })
  .meta({ ref: 'AppStoreVersionPhasedReleaseResponse' })

export type AppStoreVersionPhasedReleaseResponse = z.infer<
  typeof AppStoreVersionPhasedReleaseResponseSchema
>

export const AppStoreVersionPhasedReleaseUpdateRequestSchema = z
  .object({
    data: z.object({
      attributes: z
        .object({ phasedReleaseState: PhasedReleaseStateSchema.exactOptional() })
        .exactOptional(),
      id: z.string(),
      type: z.literal('appStoreVersionPhasedReleases'),
    }),
  })
  .meta({ ref: 'AppStoreVersionPhasedReleaseUpdateRequest' })

export type AppStoreVersionPhasedReleaseUpdateRequest = z.infer<
  typeof AppStoreVersionPhasedReleaseUpdateRequestSchema
>

export const RoutingAppCoverageSchema = z
  .object({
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
  .meta({ ref: 'RoutingAppCoverage' })

export type RoutingAppCoverage = z.infer<typeof RoutingAppCoverageSchema>

export const AppStoreVersionSubmissionSchema = z
  .object({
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
  .meta({ ref: 'AppStoreVersionSubmission' })

export type AppStoreVersionSubmission = z.infer<typeof AppStoreVersionSubmissionSchema>

export const IdfaDeclarationSchema = z
  .object({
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
  .meta({ ref: 'IdfaDeclaration' })

export type IdfaDeclaration = z.infer<typeof IdfaDeclarationSchema>

export const AppStoreVersionResponseSchema = z
  .object({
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
  .meta({ ref: 'AppStoreVersionResponse' })

export type AppStoreVersionResponse = z.infer<typeof AppStoreVersionResponseSchema>

export const AppStoreVersionSubmissionCreateRequestSchema = z
  .object({
    data: z.object({
      relationships: z.object({
        appStoreVersion: z.object({
          data: z.object({ id: z.string(), type: z.literal('appStoreVersions') }),
        }),
      }),
      type: z.literal('appStoreVersionSubmissions'),
    }),
  })
  .meta({ ref: 'AppStoreVersionSubmissionCreateRequest' })

export type AppStoreVersionSubmissionCreateRequest = z.infer<
  typeof AppStoreVersionSubmissionCreateRequestSchema
>

export const AppStoreVersionSubmissionResponseSchema = z
  .object({ data: AppStoreVersionSubmissionSchema, links: DocumentLinksSchema })
  .meta({ ref: 'AppStoreVersionSubmissionResponse' })

export type AppStoreVersionSubmissionResponse = z.infer<
  typeof AppStoreVersionSubmissionResponseSchema
>

export const AppStoreVersionUpdateRequestSchema = z
  .object({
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
            .object({
              data: z.object({ id: z.string(), type: z.literal('builds') }).exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      type: z.literal('appStoreVersions'),
    }),
  })
  .meta({ ref: 'AppStoreVersionUpdateRequest' })

export type AppStoreVersionUpdateRequest = z.infer<typeof AppStoreVersionUpdateRequestSchema>

export const AppStoreVersionsResponseSchema = z
  .object({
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
  .meta({ ref: 'AppStoreVersionsResponse' })

export type AppStoreVersionsResponse = z.infer<typeof AppStoreVersionsResponseSchema>

export const AppUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'AppUpdateRequest' })

export type AppUpdateRequest = z.infer<typeof AppUpdateRequestSchema>

export const AppsResponseSchema = z
  .object({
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
  .meta({ ref: 'AppsResponse' })

export type AppsResponse = z.infer<typeof AppsResponseSchema>

export const BetaAppLocalizationCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'BetaAppLocalizationCreateRequest' })

export type BetaAppLocalizationCreateRequest = z.infer<
  typeof BetaAppLocalizationCreateRequestSchema
>

export const BetaAppLocalizationResponseSchema = z
  .object({
    data: BetaAppLocalizationSchema,
    included: z.array(AppSchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'BetaAppLocalizationResponse' })

export type BetaAppLocalizationResponse = z.infer<typeof BetaAppLocalizationResponseSchema>

export const BetaAppLocalizationUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'BetaAppLocalizationUpdateRequest' })

export type BetaAppLocalizationUpdateRequest = z.infer<
  typeof BetaAppLocalizationUpdateRequestSchema
>

export const BetaAppLocalizationsResponseSchema = z
  .object({
    data: z.array(BetaAppLocalizationSchema),
    included: z.array(AppSchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BetaAppLocalizationsResponse' })

export type BetaAppLocalizationsResponse = z.infer<typeof BetaAppLocalizationsResponseSchema>

export const BetaAppReviewDetailResponseSchema = z
  .object({
    data: BetaAppReviewDetailSchema,
    included: z.array(AppSchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'BetaAppReviewDetailResponse' })

export type BetaAppReviewDetailResponse = z.infer<typeof BetaAppReviewDetailResponseSchema>

export const BetaAppReviewDetailUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'BetaAppReviewDetailUpdateRequest' })

export type BetaAppReviewDetailUpdateRequest = z.infer<
  typeof BetaAppReviewDetailUpdateRequestSchema
>

export const BetaAppReviewDetailsResponseSchema = z
  .object({
    data: z.array(BetaAppReviewDetailSchema),
    included: z.array(AppSchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BetaAppReviewDetailsResponse' })

export type BetaAppReviewDetailsResponse = z.infer<typeof BetaAppReviewDetailsResponseSchema>

export const BetaReviewStateSchema = z
  .enum(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'])
  .meta({ ref: 'BetaReviewState' })

export type BetaReviewState = z.infer<typeof BetaReviewStateSchema>

export const BetaAppReviewSubmissionSchema = z
  .object({
    attributes: z
      .object({ betaReviewState: BetaReviewStateSchema.exactOptional() })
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
    type: z.literal('betaAppReviewSubmissions'),
  })
  .meta({ ref: 'BetaAppReviewSubmission' })

export type BetaAppReviewSubmission = z.infer<typeof BetaAppReviewSubmissionSchema>

export const BetaAppReviewSubmissionCreateRequestSchema = z
  .object({
    data: z.object({
      relationships: z.object({
        build: z.object({ data: z.object({ id: z.string(), type: z.literal('builds') }) }),
      }),
      type: z.literal('betaAppReviewSubmissions'),
    }),
  })
  .meta({ ref: 'BetaAppReviewSubmissionCreateRequest' })

export type BetaAppReviewSubmissionCreateRequest = z.infer<
  typeof BetaAppReviewSubmissionCreateRequestSchema
>

export const BetaAppReviewSubmissionResponseSchema = z
  .object({
    data: BetaAppReviewSubmissionSchema,
    included: z.array(BuildSchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'BetaAppReviewSubmissionResponse' })

export type BetaAppReviewSubmissionResponse = z.infer<typeof BetaAppReviewSubmissionResponseSchema>

export const BetaAppReviewSubmissionsResponseSchema = z
  .object({
    data: z.array(BetaAppReviewSubmissionSchema),
    included: z.array(BuildSchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BetaAppReviewSubmissionsResponse' })

export type BetaAppReviewSubmissionsResponse = z.infer<
  typeof BetaAppReviewSubmissionsResponseSchema
>

export const BetaBuildLocalizationSchema = z
  .object({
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
  .meta({ ref: 'BetaBuildLocalization' })

export type BetaBuildLocalization = z.infer<typeof BetaBuildLocalizationSchema>

export const BetaBuildLocalizationCreateRequestSchema = z
  .object({
    data: z.object({
      attributes: z.object({ locale: z.string(), whatsNew: z.string().exactOptional() }),
      relationships: z.object({
        build: z.object({ data: z.object({ id: z.string(), type: z.literal('builds') }) }),
      }),
      type: z.literal('betaBuildLocalizations'),
    }),
  })
  .meta({ ref: 'BetaBuildLocalizationCreateRequest' })

export type BetaBuildLocalizationCreateRequest = z.infer<
  typeof BetaBuildLocalizationCreateRequestSchema
>

export const BetaBuildLocalizationResponseSchema = z
  .object({
    data: BetaBuildLocalizationSchema,
    included: z.array(BuildSchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'BetaBuildLocalizationResponse' })

export type BetaBuildLocalizationResponse = z.infer<typeof BetaBuildLocalizationResponseSchema>

export const BetaBuildLocalizationUpdateRequestSchema = z
  .object({
    data: z.object({
      attributes: z.object({ whatsNew: z.string().exactOptional() }).exactOptional(),
      id: z.string(),
      type: z.literal('betaBuildLocalizations'),
    }),
  })
  .meta({ ref: 'BetaBuildLocalizationUpdateRequest' })

export type BetaBuildLocalizationUpdateRequest = z.infer<
  typeof BetaBuildLocalizationUpdateRequestSchema
>

export const BetaBuildLocalizationsResponseSchema = z
  .object({
    data: z.array(BetaBuildLocalizationSchema),
    included: z.array(BuildSchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BetaBuildLocalizationsResponse' })

export type BetaBuildLocalizationsResponse = z.infer<typeof BetaBuildLocalizationsResponseSchema>

export const BetaGroupBetaTestersLinkagesRequestSchema = z
  .object({ data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })) })
  .meta({ ref: 'BetaGroupBetaTestersLinkagesRequest' })

export type BetaGroupBetaTestersLinkagesRequest = z.infer<
  typeof BetaGroupBetaTestersLinkagesRequestSchema
>

export const BetaGroupBetaTestersLinkagesResponseSchema = z
  .object({
    data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BetaGroupBetaTestersLinkagesResponse' })

export type BetaGroupBetaTestersLinkagesResponse = z.infer<
  typeof BetaGroupBetaTestersLinkagesResponseSchema
>

export const BetaGroupBuildsLinkagesRequestSchema = z
  .object({ data: z.array(z.object({ id: z.string(), type: z.literal('builds') })) })
  .meta({ ref: 'BetaGroupBuildsLinkagesRequest' })

export type BetaGroupBuildsLinkagesRequest = z.infer<typeof BetaGroupBuildsLinkagesRequestSchema>

export const BetaGroupBuildsLinkagesResponseSchema = z
  .object({
    data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BetaGroupBuildsLinkagesResponse' })

export type BetaGroupBuildsLinkagesResponse = z.infer<typeof BetaGroupBuildsLinkagesResponseSchema>

export const BetaGroupCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'BetaGroupCreateRequest' })

export type BetaGroupCreateRequest = z.infer<typeof BetaGroupCreateRequestSchema>

export const BetaInviteTypeSchema = z.enum(['EMAIL', 'PUBLIC_LINK']).meta({ ref: 'BetaInviteType' })

export type BetaInviteType = z.infer<typeof BetaInviteTypeSchema>

export const BetaTesterSchema = z
  .object({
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
  .meta({ ref: 'BetaTester' })

export type BetaTester = z.infer<typeof BetaTesterSchema>

export const BetaGroupResponseSchema = z
  .object({
    data: BetaGroupSchema,
    included: z.array(z.xor([AppSchema, BuildSchema, BetaTesterSchema])).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'BetaGroupResponse' })

export type BetaGroupResponse = z.infer<typeof BetaGroupResponseSchema>

export const BetaGroupUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'BetaGroupUpdateRequest' })

export type BetaGroupUpdateRequest = z.infer<typeof BetaGroupUpdateRequestSchema>

export const BetaGroupsResponseSchema = z
  .object({
    data: z.array(BetaGroupSchema),
    included: z.array(z.xor([AppSchema, BuildSchema, BetaTesterSchema])).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BetaGroupsResponse' })

export type BetaGroupsResponse = z.infer<typeof BetaGroupsResponseSchema>

export const BetaLicenseAgreementResponseSchema = z
  .object({
    data: BetaLicenseAgreementSchema,
    included: z.array(AppSchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'BetaLicenseAgreementResponse' })

export type BetaLicenseAgreementResponse = z.infer<typeof BetaLicenseAgreementResponseSchema>

export const BetaLicenseAgreementUpdateRequestSchema = z
  .object({
    data: z.object({
      attributes: z.object({ agreementText: z.string().exactOptional() }).exactOptional(),
      id: z.string(),
      type: z.literal('betaLicenseAgreements'),
    }),
  })
  .meta({ ref: 'BetaLicenseAgreementUpdateRequest' })

export type BetaLicenseAgreementUpdateRequest = z.infer<
  typeof BetaLicenseAgreementUpdateRequestSchema
>

export const BetaLicenseAgreementsResponseSchema = z
  .object({
    data: z.array(BetaLicenseAgreementSchema),
    included: z.array(AppSchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BetaLicenseAgreementsResponse' })

export type BetaLicenseAgreementsResponse = z.infer<typeof BetaLicenseAgreementsResponseSchema>

export const BetaTesterAppsLinkagesRequestSchema = z
  .object({ data: z.array(z.object({ id: z.string(), type: z.literal('apps') })) })
  .meta({ ref: 'BetaTesterAppsLinkagesRequest' })

export type BetaTesterAppsLinkagesRequest = z.infer<typeof BetaTesterAppsLinkagesRequestSchema>

export const BetaTesterAppsLinkagesResponseSchema = z
  .object({
    data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BetaTesterAppsLinkagesResponse' })

export type BetaTesterAppsLinkagesResponse = z.infer<typeof BetaTesterAppsLinkagesResponseSchema>

export const BetaTesterBetaGroupsLinkagesRequestSchema = z
  .object({ data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })) })
  .meta({ ref: 'BetaTesterBetaGroupsLinkagesRequest' })

export type BetaTesterBetaGroupsLinkagesRequest = z.infer<
  typeof BetaTesterBetaGroupsLinkagesRequestSchema
>

export const BetaTesterBetaGroupsLinkagesResponseSchema = z
  .object({
    data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BetaTesterBetaGroupsLinkagesResponse' })

export type BetaTesterBetaGroupsLinkagesResponse = z.infer<
  typeof BetaTesterBetaGroupsLinkagesResponseSchema
>

export const BetaTesterBuildsLinkagesRequestSchema = z
  .object({ data: z.array(z.object({ id: z.string(), type: z.literal('builds') })) })
  .meta({ ref: 'BetaTesterBuildsLinkagesRequest' })

export type BetaTesterBuildsLinkagesRequest = z.infer<typeof BetaTesterBuildsLinkagesRequestSchema>

export const BetaTesterBuildsLinkagesResponseSchema = z
  .object({
    data: z.array(z.object({ id: z.string(), type: z.literal('builds') })),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BetaTesterBuildsLinkagesResponse' })

export type BetaTesterBuildsLinkagesResponse = z.infer<
  typeof BetaTesterBuildsLinkagesResponseSchema
>

export const BetaTesterCreateRequestSchema = z
  .object({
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
              data: z
                .array(z.object({ id: z.string(), type: z.literal('builds') }))
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      type: z.literal('betaTesters'),
    }),
  })
  .meta({ ref: 'BetaTesterCreateRequest' })

export type BetaTesterCreateRequest = z.infer<typeof BetaTesterCreateRequestSchema>

export const BetaTesterInvitationSchema = z
  .object({ id: z.string(), links: ResourceLinksSchema, type: z.literal('betaTesterInvitations') })
  .meta({ ref: 'BetaTesterInvitation' })

export type BetaTesterInvitation = z.infer<typeof BetaTesterInvitationSchema>

export const BetaTesterInvitationCreateRequestSchema = z
  .object({
    data: z.object({
      relationships: z.object({
        app: z.object({ data: z.object({ id: z.string(), type: z.literal('apps') }) }),
        betaTester: z.object({
          data: z.object({ id: z.string(), type: z.literal('betaTesters') }),
        }),
      }),
      type: z.literal('betaTesterInvitations'),
    }),
  })
  .meta({ ref: 'BetaTesterInvitationCreateRequest' })

export type BetaTesterInvitationCreateRequest = z.infer<
  typeof BetaTesterInvitationCreateRequestSchema
>

export const BetaTesterInvitationResponseSchema = z
  .object({ data: BetaTesterInvitationSchema, links: DocumentLinksSchema })
  .meta({ ref: 'BetaTesterInvitationResponse' })

export type BetaTesterInvitationResponse = z.infer<typeof BetaTesterInvitationResponseSchema>

export const BetaTesterResponseSchema = z
  .object({
    data: BetaTesterSchema,
    included: z.array(z.xor([AppSchema, BetaGroupSchema, BuildSchema])).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'BetaTesterResponse' })

export type BetaTesterResponse = z.infer<typeof BetaTesterResponseSchema>

export const BetaTestersResponseSchema = z
  .object({
    data: z.array(BetaTesterSchema),
    included: z.array(z.xor([AppSchema, BetaGroupSchema, BuildSchema])).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BetaTestersResponse' })

export type BetaTestersResponse = z.infer<typeof BetaTestersResponseSchema>

export const BuildAppEncryptionDeclarationLinkageRequestSchema = z
  .object({ data: z.object({ id: z.string(), type: z.literal('appEncryptionDeclarations') }) })
  .meta({ ref: 'BuildAppEncryptionDeclarationLinkageRequest' })

export type BuildAppEncryptionDeclarationLinkageRequest = z.infer<
  typeof BuildAppEncryptionDeclarationLinkageRequestSchema
>

export const BuildAppEncryptionDeclarationLinkageResponseSchema = z
  .object({
    data: z.object({ id: z.string(), type: z.literal('appEncryptionDeclarations') }),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'BuildAppEncryptionDeclarationLinkageResponse' })

export type BuildAppEncryptionDeclarationLinkageResponse = z.infer<
  typeof BuildAppEncryptionDeclarationLinkageResponseSchema
>

export const ExternalBetaStateSchema = z
  .enum([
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
  .meta({ ref: 'ExternalBetaState' })

export type ExternalBetaState = z.infer<typeof ExternalBetaStateSchema>

export const InternalBetaStateSchema = z
  .enum([
    'PROCESSING',
    'PROCESSING_EXCEPTION',
    'MISSING_EXPORT_COMPLIANCE',
    'READY_FOR_BETA_TESTING',
    'IN_BETA_TESTING',
    'EXPIRED',
    'IN_EXPORT_COMPLIANCE_REVIEW',
  ])
  .meta({ ref: 'InternalBetaState' })

export type InternalBetaState = z.infer<typeof InternalBetaStateSchema>

export const BuildBetaDetailSchema = z
  .object({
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
  .meta({ ref: 'BuildBetaDetail' })

export type BuildBetaDetail = z.infer<typeof BuildBetaDetailSchema>

export const BuildBetaDetailResponseSchema = z
  .object({
    data: BuildBetaDetailSchema,
    included: z.array(BuildSchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'BuildBetaDetailResponse' })

export type BuildBetaDetailResponse = z.infer<typeof BuildBetaDetailResponseSchema>

export const BuildBetaDetailUpdateRequestSchema = z
  .object({
    data: z.object({
      attributes: z.object({ autoNotifyEnabled: z.boolean().exactOptional() }).exactOptional(),
      id: z.string(),
      type: z.literal('buildBetaDetails'),
    }),
  })
  .meta({ ref: 'BuildBetaDetailUpdateRequest' })

export type BuildBetaDetailUpdateRequest = z.infer<typeof BuildBetaDetailUpdateRequestSchema>

export const BuildBetaDetailsResponseSchema = z
  .object({
    data: z.array(BuildBetaDetailSchema),
    included: z.array(BuildSchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BuildBetaDetailsResponse' })

export type BuildBetaDetailsResponse = z.infer<typeof BuildBetaDetailsResponseSchema>

export const BuildBetaGroupsLinkagesRequestSchema = z
  .object({ data: z.array(z.object({ id: z.string(), type: z.literal('betaGroups') })) })
  .meta({ ref: 'BuildBetaGroupsLinkagesRequest' })

export type BuildBetaGroupsLinkagesRequest = z.infer<typeof BuildBetaGroupsLinkagesRequestSchema>

export const BuildBetaNotificationSchema = z
  .object({ id: z.string(), links: ResourceLinksSchema, type: z.literal('buildBetaNotifications') })
  .meta({ ref: 'BuildBetaNotification' })

export type BuildBetaNotification = z.infer<typeof BuildBetaNotificationSchema>

export const BuildBetaNotificationCreateRequestSchema = z
  .object({
    data: z.object({
      relationships: z.object({
        build: z.object({ data: z.object({ id: z.string(), type: z.literal('builds') }) }),
      }),
      type: z.literal('buildBetaNotifications'),
    }),
  })
  .meta({ ref: 'BuildBetaNotificationCreateRequest' })

export type BuildBetaNotificationCreateRequest = z.infer<
  typeof BuildBetaNotificationCreateRequestSchema
>

export const BuildBetaNotificationResponseSchema = z
  .object({ data: BuildBetaNotificationSchema, links: DocumentLinksSchema })
  .meta({ ref: 'BuildBetaNotificationResponse' })

export type BuildBetaNotificationResponse = z.infer<typeof BuildBetaNotificationResponseSchema>

export const IconAssetTypeSchema = z
  .enum([
    'APP_STORE',
    'MESSAGES_APP_STORE',
    'WATCH_APP_STORE',
    'TV_OS_HOME_SCREEN',
    'TV_OS_TOP_SHELF',
  ])
  .meta({ ref: 'IconAssetType' })

export type IconAssetType = z.infer<typeof IconAssetTypeSchema>

export const BuildIconSchema = z
  .object({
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
  .meta({ ref: 'BuildIcon' })

export type BuildIcon = z.infer<typeof BuildIconSchema>

export const BuildIconsResponseSchema = z
  .object({
    data: z.array(BuildIconSchema),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BuildIconsResponse' })

export type BuildIconsResponse = z.infer<typeof BuildIconsResponseSchema>

export const BuildIndividualTestersLinkagesRequestSchema = z
  .object({ data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })) })
  .meta({ ref: 'BuildIndividualTestersLinkagesRequest' })

export type BuildIndividualTestersLinkagesRequest = z.infer<
  typeof BuildIndividualTestersLinkagesRequestSchema
>

export const BuildIndividualTestersLinkagesResponseSchema = z
  .object({
    data: z.array(z.object({ id: z.string(), type: z.literal('betaTesters') })),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BuildIndividualTestersLinkagesResponse' })

export type BuildIndividualTestersLinkagesResponse = z.infer<
  typeof BuildIndividualTestersLinkagesResponseSchema
>

export const DiagnosticSignatureSchema = z
  .object({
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
  .meta({ ref: 'DiagnosticSignature' })

export type DiagnosticSignature = z.infer<typeof DiagnosticSignatureSchema>

export const BuildResponseSchema = z
  .object({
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
  .meta({ ref: 'BuildResponse' })

export type BuildResponse = z.infer<typeof BuildResponseSchema>

export const BuildUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'BuildUpdateRequest' })

export type BuildUpdateRequest = z.infer<typeof BuildUpdateRequestSchema>

export const BuildsResponseSchema = z
  .object({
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
  .meta({ ref: 'BuildsResponse' })

export type BuildsResponse = z.infer<typeof BuildsResponseSchema>

export const BundleIdPlatformSchema = z.enum(['IOS', 'MAC_OS']).meta({ ref: 'BundleIdPlatform' })

export type BundleIdPlatform = z.infer<typeof BundleIdPlatformSchema>

export const BundleIdSchema = z
  .object({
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
            data: z
              .array(z.object({ id: z.string(), type: z.literal('profiles') }))
              .exactOptional(),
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
  .meta({ ref: 'BundleId' })

export type BundleId = z.infer<typeof BundleIdSchema>

export const CapabilityTypeSchema = z
  .enum([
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
  .meta({ ref: 'CapabilityType' })

export type CapabilityType = z.infer<typeof CapabilityTypeSchema>

export const CapabilityOptionSchema = z
  .object({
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
  .meta({ ref: 'CapabilityOption' })

export type CapabilityOption = z.infer<typeof CapabilityOptionSchema>

export const CapabilitySettingSchema = z
  .object({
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
  .meta({ ref: 'CapabilitySetting' })

export type CapabilitySetting = z.infer<typeof CapabilitySettingSchema>

export const BundleIdCapabilitySchema = z
  .object({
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
  .meta({ ref: 'BundleIdCapability' })

export type BundleIdCapability = z.infer<typeof BundleIdCapabilitySchema>

export const BundleIdCapabilitiesResponseSchema = z
  .object({
    data: z.array(BundleIdCapabilitySchema),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BundleIdCapabilitiesResponse' })

export type BundleIdCapabilitiesResponse = z.infer<typeof BundleIdCapabilitiesResponseSchema>

export const BundleIdCapabilityCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'BundleIdCapabilityCreateRequest' })

export type BundleIdCapabilityCreateRequest = z.infer<typeof BundleIdCapabilityCreateRequestSchema>

export const BundleIdCapabilityResponseSchema = z
  .object({ data: BundleIdCapabilitySchema, links: DocumentLinksSchema })
  .meta({ ref: 'BundleIdCapabilityResponse' })

export type BundleIdCapabilityResponse = z.infer<typeof BundleIdCapabilityResponseSchema>

export const BundleIdCapabilityUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'BundleIdCapabilityUpdateRequest' })

export type BundleIdCapabilityUpdateRequest = z.infer<typeof BundleIdCapabilityUpdateRequestSchema>

export const BundleIdCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'BundleIdCreateRequest' })

export type BundleIdCreateRequest = z.infer<typeof BundleIdCreateRequestSchema>

export const ProfileSchema = z
  .object({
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
  .meta({ ref: 'Profile' })

export type Profile = z.infer<typeof ProfileSchema>

export const BundleIdResponseSchema = z
  .object({
    data: BundleIdSchema,
    included: z.array(z.xor([ProfileSchema, BundleIdCapabilitySchema, AppSchema])).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'BundleIdResponse' })

export type BundleIdResponse = z.infer<typeof BundleIdResponseSchema>

export const BundleIdUpdateRequestSchema = z
  .object({
    data: z.object({
      attributes: z.object({ name: z.string().exactOptional() }).exactOptional(),
      id: z.string(),
      type: z.literal('bundleIds'),
    }),
  })
  .meta({ ref: 'BundleIdUpdateRequest' })

export type BundleIdUpdateRequest = z.infer<typeof BundleIdUpdateRequestSchema>

export const BundleIdsResponseSchema = z
  .object({
    data: z.array(BundleIdSchema),
    included: z.array(z.xor([ProfileSchema, BundleIdCapabilitySchema, AppSchema])).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'BundleIdsResponse' })

export type BundleIdsResponse = z.infer<typeof BundleIdsResponseSchema>

export const CertificateTypeSchema = z
  .enum([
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
  .meta({ ref: 'CertificateType' })

export type CertificateType = z.infer<typeof CertificateTypeSchema>

export const CertificateSchema = z
  .object({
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
  .meta({ ref: 'Certificate' })

export type Certificate = z.infer<typeof CertificateSchema>

export const CertificateCreateRequestSchema = z
  .object({
    data: z.object({
      attributes: z.object({ certificateType: CertificateTypeSchema, csrContent: z.string() }),
      type: z.literal('certificates'),
    }),
  })
  .meta({ ref: 'CertificateCreateRequest' })

export type CertificateCreateRequest = z.infer<typeof CertificateCreateRequestSchema>

export const CertificateResponseSchema = z
  .object({ data: CertificateSchema, links: DocumentLinksSchema })
  .meta({ ref: 'CertificateResponse' })

export type CertificateResponse = z.infer<typeof CertificateResponseSchema>

export const CertificatesResponseSchema = z
  .object({
    data: z.array(CertificateSchema),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'CertificatesResponse' })

export type CertificatesResponse = z.infer<typeof CertificatesResponseSchema>

export const DeviceSchema = z
  .object({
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
  .meta({ ref: 'Device' })

export type Device = z.infer<typeof DeviceSchema>

export const DeviceCreateRequestSchema = z
  .object({
    data: z.object({
      attributes: z.object({
        name: z.string(),
        platform: BundleIdPlatformSchema,
        udid: z.string(),
      }),
      type: z.literal('devices'),
    }),
  })
  .meta({ ref: 'DeviceCreateRequest' })

export type DeviceCreateRequest = z.infer<typeof DeviceCreateRequestSchema>

export const DeviceResponseSchema = z
  .object({ data: DeviceSchema, links: DocumentLinksSchema })
  .meta({ ref: 'DeviceResponse' })

export type DeviceResponse = z.infer<typeof DeviceResponseSchema>

export const DeviceUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'DeviceUpdateRequest' })

export type DeviceUpdateRequest = z.infer<typeof DeviceUpdateRequestSchema>

export const DevicesResponseSchema = z
  .object({
    data: z.array(DeviceSchema),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'DevicesResponse' })

export type DevicesResponse = z.infer<typeof DevicesResponseSchema>

export const DiagnosticLogSchema = z
  .object({ id: z.string(), links: ResourceLinksSchema, type: z.literal('diagnosticLogs') })
  .meta({ ref: 'DiagnosticLog' })

export type DiagnosticLog = z.infer<typeof DiagnosticLogSchema>

export const DiagnosticLogsResponseSchema = z
  .object({
    data: z.array(DiagnosticLogSchema),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'DiagnosticLogsResponse' })

export type DiagnosticLogsResponse = z.infer<typeof DiagnosticLogsResponseSchema>

export const DiagnosticSignaturesResponseSchema = z
  .object({
    data: z.array(DiagnosticSignatureSchema),
    included: z.array(DiagnosticLogSchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'DiagnosticSignaturesResponse' })

export type DiagnosticSignaturesResponse = z.infer<typeof DiagnosticSignaturesResponseSchema>

export const EndUserLicenseAgreementCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'EndUserLicenseAgreementCreateRequest' })

export type EndUserLicenseAgreementCreateRequest = z.infer<
  typeof EndUserLicenseAgreementCreateRequestSchema
>

export const EndUserLicenseAgreementResponseSchema = z
  .object({
    data: EndUserLicenseAgreementSchema,
    included: z.array(TerritorySchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'EndUserLicenseAgreementResponse' })

export type EndUserLicenseAgreementResponse = z.infer<typeof EndUserLicenseAgreementResponseSchema>

export const EndUserLicenseAgreementUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'EndUserLicenseAgreementUpdateRequest' })

export type EndUserLicenseAgreementUpdateRequest = z.infer<
  typeof EndUserLicenseAgreementUpdateRequestSchema
>

export const ErrorResponseSchema = z
  .object({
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
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema = z
  .object({
    data: z.array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') })),
  })
  .meta({ ref: 'GameCenterEnabledVersionCompatibleVersionsLinkagesRequest' })

export type GameCenterEnabledVersionCompatibleVersionsLinkagesRequest = z.infer<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema
>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema = z
  .object({
    data: z.array(z.object({ id: z.string(), type: z.literal('gameCenterEnabledVersions') })),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'GameCenterEnabledVersionCompatibleVersionsLinkagesResponse' })

export type GameCenterEnabledVersionCompatibleVersionsLinkagesResponse = z.infer<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema
>

export const GameCenterEnabledVersionsResponseSchema = z
  .object({
    data: z.array(GameCenterEnabledVersionSchema),
    included: z.array(GameCenterEnabledVersionSchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'GameCenterEnabledVersionsResponse' })

export type GameCenterEnabledVersionsResponse = z.infer<
  typeof GameCenterEnabledVersionsResponseSchema
>

export const IdfaDeclarationCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'IdfaDeclarationCreateRequest' })

export type IdfaDeclarationCreateRequest = z.infer<typeof IdfaDeclarationCreateRequestSchema>

export const IdfaDeclarationResponseSchema = z
  .object({ data: IdfaDeclarationSchema, links: DocumentLinksSchema })
  .meta({ ref: 'IdfaDeclarationResponse' })

export type IdfaDeclarationResponse = z.infer<typeof IdfaDeclarationResponseSchema>

export const IdfaDeclarationUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'IdfaDeclarationUpdateRequest' })

export type IdfaDeclarationUpdateRequest = z.infer<typeof IdfaDeclarationUpdateRequestSchema>

export const InAppPurchaseResponseSchema = z
  .object({ data: InAppPurchaseSchema, links: DocumentLinksSchema })
  .meta({ ref: 'InAppPurchaseResponse' })

export type InAppPurchaseResponse = z.infer<typeof InAppPurchaseResponseSchema>

export const InAppPurchasesResponseSchema = z
  .object({
    data: z.array(InAppPurchaseSchema),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'InAppPurchasesResponse' })

export type InAppPurchasesResponse = z.infer<typeof InAppPurchasesResponseSchema>

export const PerfPowerMetricsResponseSchema = z
  .object({
    data: z.array(PerfPowerMetricSchema),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'PerfPowerMetricsResponse' })

export type PerfPowerMetricsResponse = z.infer<typeof PerfPowerMetricsResponseSchema>

export const PreReleaseVersionsResponseSchema = z
  .object({
    data: z.array(PrereleaseVersionSchema),
    included: z.array(z.xor([BuildSchema, AppSchema])).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'PreReleaseVersionsResponse' })

export type PreReleaseVersionsResponse = z.infer<typeof PreReleaseVersionsResponseSchema>

export const PrereleaseVersionResponseSchema = z
  .object({
    data: PrereleaseVersionSchema,
    included: z.array(z.xor([BuildSchema, AppSchema])).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'PrereleaseVersionResponse' })

export type PrereleaseVersionResponse = z.infer<typeof PrereleaseVersionResponseSchema>

export const ProfileCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'ProfileCreateRequest' })

export type ProfileCreateRequest = z.infer<typeof ProfileCreateRequestSchema>

export const ProfileResponseSchema = z
  .object({
    data: ProfileSchema,
    included: z.array(z.xor([BundleIdSchema, DeviceSchema, CertificateSchema])).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'ProfileResponse' })

export type ProfileResponse = z.infer<typeof ProfileResponseSchema>

export const ProfilesResponseSchema = z
  .object({
    data: z.array(ProfileSchema),
    included: z.array(z.xor([BundleIdSchema, DeviceSchema, CertificateSchema])).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'ProfilesResponse' })

export type ProfilesResponse = z.infer<typeof ProfilesResponseSchema>

export const RoutingAppCoverageCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'RoutingAppCoverageCreateRequest' })

export type RoutingAppCoverageCreateRequest = z.infer<typeof RoutingAppCoverageCreateRequestSchema>

export const RoutingAppCoverageResponseSchema = z
  .object({ data: RoutingAppCoverageSchema, links: DocumentLinksSchema })
  .meta({ ref: 'RoutingAppCoverageResponse' })

export type RoutingAppCoverageResponse = z.infer<typeof RoutingAppCoverageResponseSchema>

export const RoutingAppCoverageUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'RoutingAppCoverageUpdateRequest' })

export type RoutingAppCoverageUpdateRequest = z.infer<typeof RoutingAppCoverageUpdateRequestSchema>

export const TerritoriesResponseSchema = z
  .object({
    data: z.array(TerritorySchema),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'TerritoriesResponse' })

export type TerritoriesResponse = z.infer<typeof TerritoriesResponseSchema>

export const TerritoryResponseSchema = z
  .object({ data: TerritorySchema, links: DocumentLinksSchema })
  .meta({ ref: 'TerritoryResponse' })

export type TerritoryResponse = z.infer<typeof TerritoryResponseSchema>

export const UserRoleSchema = z
  .enum([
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
  .meta({ ref: 'UserRole' })

export type UserRole = z.infer<typeof UserRoleSchema>

export const UserSchema = z
  .object({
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
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const UserInvitationSchema = z
  .object({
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
  .meta({ ref: 'UserInvitation' })

export type UserInvitation = z.infer<typeof UserInvitationSchema>

export const UserInvitationCreateRequestSchema = z
  .object({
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
  .meta({ ref: 'UserInvitationCreateRequest' })

export type UserInvitationCreateRequest = z.infer<typeof UserInvitationCreateRequestSchema>

export const UserInvitationResponseSchema = z
  .object({
    data: UserInvitationSchema,
    included: z.array(AppSchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'UserInvitationResponse' })

export type UserInvitationResponse = z.infer<typeof UserInvitationResponseSchema>

export const UserInvitationsResponseSchema = z
  .object({
    data: z.array(UserInvitationSchema),
    included: z.array(AppSchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'UserInvitationsResponse' })

export type UserInvitationsResponse = z.infer<typeof UserInvitationsResponseSchema>

export const UserResponseSchema = z
  .object({
    data: UserSchema,
    included: z.array(AppSchema).exactOptional(),
    links: DocumentLinksSchema,
  })
  .meta({ ref: 'UserResponse' })

export type UserResponse = z.infer<typeof UserResponseSchema>

export const UserUpdateRequestSchema = z
  .object({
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
  .meta({ ref: 'UserUpdateRequest' })

export type UserUpdateRequest = z.infer<typeof UserUpdateRequestSchema>

export const UserVisibleAppsLinkagesRequestSchema = z
  .object({ data: z.array(z.object({ id: z.string(), type: z.literal('apps') })) })
  .meta({ ref: 'UserVisibleAppsLinkagesRequest' })

export type UserVisibleAppsLinkagesRequest = z.infer<typeof UserVisibleAppsLinkagesRequestSchema>

export const UserVisibleAppsLinkagesResponseSchema = z
  .object({
    data: z.array(z.object({ id: z.string(), type: z.literal('apps') })),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'UserVisibleAppsLinkagesResponse' })

export type UserVisibleAppsLinkagesResponse = z.infer<typeof UserVisibleAppsLinkagesResponseSchema>

export const UsersResponseSchema = z
  .object({
    data: z.array(UserSchema),
    included: z.array(AppSchema).exactOptional(),
    links: PagedDocumentLinksSchema,
    meta: PagingInformationSchema.exactOptional(),
  })
  .meta({ ref: 'UsersResponse' })

export type UsersResponse = z.infer<typeof UsersResponseSchema>

export const ItcBearerTokenSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
