import * as v from 'valibot'

export const KidsAgeBandSchema = v.pipe(
  v.picklist(['FIVE_AND_UNDER', 'SIX_TO_EIGHT', 'NINE_TO_ELEVEN']),
  v.metadata({ ref: 'KidsAgeBand' }),
)

export type KidsAgeBand = v.InferOutput<typeof KidsAgeBandSchema>

export const ResourceLinksSchema = v.pipe(
  v.object({ self: v.string() }),
  v.metadata({ ref: 'ResourceLinks' }),
)

export type ResourceLinks = v.InferOutput<typeof ResourceLinksSchema>

export const AgeRatingDeclarationSchema = v.pipe(
  v.object({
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
    links: ResourceLinksSchema,
    type: v.literal('ageRatingDeclarations'),
  }),
  v.metadata({ ref: 'AgeRatingDeclaration' }),
)

export type AgeRatingDeclaration = v.InferOutput<typeof AgeRatingDeclarationSchema>

export const DocumentLinksSchema = v.pipe(
  v.object({ self: v.string() }),
  v.metadata({ ref: 'DocumentLinks' }),
)

export type DocumentLinks = v.InferOutput<typeof DocumentLinksSchema>

export const AgeRatingDeclarationResponseSchema = v.pipe(
  v.object({ data: AgeRatingDeclarationSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'AgeRatingDeclarationResponse' }),
)

export type AgeRatingDeclarationResponse = v.InferOutput<typeof AgeRatingDeclarationResponseSchema>

export const AgeRatingDeclarationUpdateRequestSchema = v.pipe(
  v.object({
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
            profanityOrCrudeHumor: v.picklist([
              'NONE',
              'INFREQUENT_OR_MILD',
              'FREQUENT_OR_INTENSE',
            ]),
            seventeenPlus: v.boolean(),
            sexualContentGraphicAndNudity: v.picklist([
              'NONE',
              'INFREQUENT_OR_MILD',
              'FREQUENT_OR_INTENSE',
            ]),
            sexualContentOrNudity: v.picklist([
              'NONE',
              'INFREQUENT_OR_MILD',
              'FREQUENT_OR_INTENSE',
            ]),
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
  }),
  v.metadata({ ref: 'AgeRatingDeclarationUpdateRequest' }),
)

export type AgeRatingDeclarationUpdateRequest = v.InferOutput<
  typeof AgeRatingDeclarationUpdateRequestSchema
>

export const PagingInformationSchema = v.pipe(
  v.object({
    paging: v.object({
      limit: v.pipe(v.number(), v.integer()),
      total: v.pipe(v.number(), v.integer()),
    }),
  }),
  v.metadata({ ref: 'PagingInformation' }),
)

export type PagingInformation = v.InferOutput<typeof PagingInformationSchema>

export const AppSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'App' }),
)

export type App = v.InferOutput<typeof AppSchema>

export const AppBetaTestersLinkagesRequestSchema = v.pipe(
  v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })) }),
  v.metadata({ ref: 'AppBetaTestersLinkagesRequest' }),
)

export type AppBetaTestersLinkagesRequest = v.InferOutput<
  typeof AppBetaTestersLinkagesRequestSchema
>

export const PlatformSchema = v.pipe(
  v.picklist(['IOS', 'MAC_OS', 'TV_OS']),
  v.metadata({ ref: 'Platform' }),
)

export type Platform = v.InferOutput<typeof PlatformSchema>

export const AppCategorySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppCategory' }),
)

export type AppCategory = v.InferOutput<typeof AppCategorySchema>

export const PagedDocumentLinksSchema = v.pipe(
  v.object({ first: v.optional(v.string()), next: v.optional(v.string()), self: v.string() }),
  v.metadata({ ref: 'PagedDocumentLinks' }),
)

export type PagedDocumentLinks = v.InferOutput<typeof PagedDocumentLinksSchema>

export const AppCategoriesResponseSchema = v.pipe(
  v.object({
    data: v.array(AppCategorySchema),
    included: v.optional(v.array(v.union([AppCategorySchema, AppCategorySchema]))),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'AppCategoriesResponse' }),
)

export type AppCategoriesResponse = v.InferOutput<typeof AppCategoriesResponseSchema>

export const AppCategoryResponseSchema = v.pipe(
  v.object({
    data: AppCategorySchema,
    included: v.optional(v.array(v.union([AppCategorySchema, AppCategorySchema]))),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'AppCategoryResponse' }),
)

export type AppCategoryResponse = v.InferOutput<typeof AppCategoryResponseSchema>

export const AppEncryptionDeclarationStateSchema = v.pipe(
  v.picklist(['IN_REVIEW', 'APPROVED', 'REJECTED', 'INVALID', 'EXPIRED']),
  v.metadata({ ref: 'AppEncryptionDeclarationState' }),
)

export type AppEncryptionDeclarationState = v.InferOutput<
  typeof AppEncryptionDeclarationStateSchema
>

export const AppEncryptionDeclarationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppEncryptionDeclaration' }),
)

export type AppEncryptionDeclaration = v.InferOutput<typeof AppEncryptionDeclarationSchema>

export const AppEncryptionDeclarationBuildsLinkagesRequestSchema = v.pipe(
  v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('builds') })) }),
  v.metadata({ ref: 'AppEncryptionDeclarationBuildsLinkagesRequest' }),
)

export type AppEncryptionDeclarationBuildsLinkagesRequest = v.InferOutput<
  typeof AppEncryptionDeclarationBuildsLinkagesRequestSchema
>

export const AppEncryptionDeclarationResponseSchema = v.pipe(
  v.object({
    data: AppEncryptionDeclarationSchema,
    included: v.optional(v.array(AppSchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'AppEncryptionDeclarationResponse' }),
)

export type AppEncryptionDeclarationResponse = v.InferOutput<
  typeof AppEncryptionDeclarationResponseSchema
>

export const AppEncryptionDeclarationsResponseSchema = v.pipe(
  v.object({
    data: v.array(AppEncryptionDeclarationSchema),
    included: v.optional(v.array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'AppEncryptionDeclarationsResponse' }),
)

export type AppEncryptionDeclarationsResponse = v.InferOutput<
  typeof AppEncryptionDeclarationsResponseSchema
>

export const AppStoreAgeRatingSchema = v.pipe(
  v.picklist(['FOUR_PLUS', 'NINE_PLUS', 'TWELVE_PLUS', 'SEVENTEEN_PLUS']),
  v.metadata({ ref: 'AppStoreAgeRating' }),
)

export type AppStoreAgeRating = v.InferOutput<typeof AppStoreAgeRatingSchema>

export const AppStoreVersionStateSchema = v.pipe(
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
  v.metadata({ ref: 'AppStoreVersionState' }),
)

export type AppStoreVersionState = v.InferOutput<typeof AppStoreVersionStateSchema>

export const BrazilAgeRatingSchema = v.pipe(
  v.picklist(['L', 'TEN', 'TWELVE', 'FOURTEEN', 'SIXTEEN', 'EIGHTEEN']),
  v.metadata({ ref: 'BrazilAgeRating' }),
)

export type BrazilAgeRating = v.InferOutput<typeof BrazilAgeRatingSchema>

export const AppInfoSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppInfo' }),
)

export type AppInfo = v.InferOutput<typeof AppInfoSchema>

export const AppInfoLocalizationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppInfoLocalization' }),
)

export type AppInfoLocalization = v.InferOutput<typeof AppInfoLocalizationSchema>

export const AppInfoLocalizationCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppInfoLocalizationCreateRequest' }),
)

export type AppInfoLocalizationCreateRequest = v.InferOutput<
  typeof AppInfoLocalizationCreateRequestSchema
>

export const AppInfoLocalizationResponseSchema = v.pipe(
  v.object({ data: AppInfoLocalizationSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'AppInfoLocalizationResponse' }),
)

export type AppInfoLocalizationResponse = v.InferOutput<typeof AppInfoLocalizationResponseSchema>

export const AppInfoLocalizationUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppInfoLocalizationUpdateRequest' }),
)

export type AppInfoLocalizationUpdateRequest = v.InferOutput<
  typeof AppInfoLocalizationUpdateRequestSchema
>

export const AppInfoLocalizationsResponseSchema = v.pipe(
  v.object({
    data: v.array(AppInfoLocalizationSchema),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'AppInfoLocalizationsResponse' }),
)

export type AppInfoLocalizationsResponse = v.InferOutput<typeof AppInfoLocalizationsResponseSchema>

export const AppInfoResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppInfoResponse' }),
)

export type AppInfoResponse = v.InferOutput<typeof AppInfoResponseSchema>

export const AppInfoUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppInfoUpdateRequest' }),
)

export type AppInfoUpdateRequest = v.InferOutput<typeof AppInfoUpdateRequestSchema>

export const AppInfosResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppInfosResponse' }),
)

export type AppInfosResponse = v.InferOutput<typeof AppInfosResponseSchema>

export const AppMediaStateErrorSchema = v.pipe(
  v.partial(v.object({ code: v.string(), description: v.string() })),
  v.metadata({ ref: 'AppMediaStateError' }),
)

export type AppMediaStateError = v.InferOutput<typeof AppMediaStateErrorSchema>

export const AppMediaAssetStateSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.array(AppMediaStateErrorSchema),
      state: v.picklist(['AWAITING_UPLOAD', 'UPLOAD_COMPLETE', 'COMPLETE', 'FAILED']),
      warnings: v.array(AppMediaStateErrorSchema),
    }),
  ),
  v.metadata({ ref: 'AppMediaAssetState' }),
)

export type AppMediaAssetState = v.InferOutput<typeof AppMediaAssetStateSchema>

export const AppPreOrderSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppPreOrder' }),
)

export type AppPreOrder = v.InferOutput<typeof AppPreOrderSchema>

export const AppPreOrderCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppPreOrderCreateRequest' }),
)

export type AppPreOrderCreateRequest = v.InferOutput<typeof AppPreOrderCreateRequestSchema>

export const AppPreOrderResponseSchema = v.pipe(
  v.object({ data: AppPreOrderSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'AppPreOrderResponse' }),
)

export type AppPreOrderResponse = v.InferOutput<typeof AppPreOrderResponseSchema>

export const AppPreOrderUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppPreOrderUpdateRequest' }),
)

export type AppPreOrderUpdateRequest = v.InferOutput<typeof AppPreOrderUpdateRequestSchema>

export const ImageAssetSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(v.number(), v.integer()),
      templateUrl: v.string(),
      width: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'ImageAsset' }),
)

export type ImageAsset = v.InferOutput<typeof ImageAssetSchema>

export const UploadOperationHeaderSchema = v.pipe(
  v.partial(v.object({ name: v.string(), value: v.string() })),
  v.metadata({ ref: 'UploadOperationHeader' }),
)

export type UploadOperationHeader = v.InferOutput<typeof UploadOperationHeaderSchema>

export const UploadOperationSchema = v.pipe(
  v.partial(
    v.object({
      length: v.pipe(v.number(), v.integer()),
      method: v.string(),
      offset: v.pipe(v.number(), v.integer()),
      requestHeaders: v.array(UploadOperationHeaderSchema),
      url: v.string(),
    }),
  ),
  v.metadata({ ref: 'UploadOperation' }),
)

export type UploadOperation = v.InferOutput<typeof UploadOperationSchema>

export const AppPreviewSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppPreview' }),
)

export type AppPreview = v.InferOutput<typeof AppPreviewSchema>

export const AppPreviewCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppPreviewCreateRequest' }),
)

export type AppPreviewCreateRequest = v.InferOutput<typeof AppPreviewCreateRequestSchema>

export const AppPreviewResponseSchema = v.pipe(
  v.object({ data: AppPreviewSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'AppPreviewResponse' }),
)

export type AppPreviewResponse = v.InferOutput<typeof AppPreviewResponseSchema>

export const PreviewTypeSchema = v.pipe(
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
  v.metadata({ ref: 'PreviewType' }),
)

export type PreviewType = v.InferOutput<typeof PreviewTypeSchema>

export const AppPreviewSetSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppPreviewSet' }),
)

export type AppPreviewSet = v.InferOutput<typeof AppPreviewSetSchema>

export const AppPreviewSetAppPreviewsLinkagesRequestSchema = v.pipe(
  v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('appPreviews') })) }),
  v.metadata({ ref: 'AppPreviewSetAppPreviewsLinkagesRequest' }),
)

export type AppPreviewSetAppPreviewsLinkagesRequest = v.InferOutput<
  typeof AppPreviewSetAppPreviewsLinkagesRequestSchema
>

export const AppPreviewSetAppPreviewsLinkagesResponseSchema = v.pipe(
  v.object({
    data: v.array(v.object({ id: v.string(), type: v.literal('appPreviews') })),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'AppPreviewSetAppPreviewsLinkagesResponse' }),
)

export type AppPreviewSetAppPreviewsLinkagesResponse = v.InferOutput<
  typeof AppPreviewSetAppPreviewsLinkagesResponseSchema
>

export const AppPreviewSetCreateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.object({ previewType: PreviewTypeSchema }),
      relationships: v.object({
        appStoreVersionLocalization: v.object({
          data: v.object({ id: v.string(), type: v.literal('appStoreVersionLocalizations') }),
        }),
      }),
      type: v.literal('appPreviewSets'),
    }),
  }),
  v.metadata({ ref: 'AppPreviewSetCreateRequest' }),
)

export type AppPreviewSetCreateRequest = v.InferOutput<typeof AppPreviewSetCreateRequestSchema>

export const AppPreviewSetResponseSchema = v.pipe(
  v.object({
    data: AppPreviewSetSchema,
    included: v.optional(v.array(AppPreviewSchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'AppPreviewSetResponse' }),
)

export type AppPreviewSetResponse = v.InferOutput<typeof AppPreviewSetResponseSchema>

export const AppPreviewSetsResponseSchema = v.pipe(
  v.object({
    data: v.array(AppPreviewSetSchema),
    included: v.optional(v.array(AppPreviewSchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'AppPreviewSetsResponse' }),
)

export type AppPreviewSetsResponse = v.InferOutput<typeof AppPreviewSetsResponseSchema>

export const AppPreviewUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppPreviewUpdateRequest' }),
)

export type AppPreviewUpdateRequest = v.InferOutput<typeof AppPreviewUpdateRequestSchema>

export const AppPreviewsResponseSchema = v.pipe(
  v.object({
    data: v.array(AppPreviewSchema),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'AppPreviewsResponse' }),
)

export type AppPreviewsResponse = v.InferOutput<typeof AppPreviewsResponseSchema>

export const AppPriceSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppPrice' }),
)

export type AppPrice = v.InferOutput<typeof AppPriceSchema>

export const AppPricePointSchema = v.pipe(
  v.object({
    attributes: v.optional(
      v.partial(v.object({ customerPrice: v.string(), proceeds: v.string() })),
    ),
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
  }),
  v.metadata({ ref: 'AppPricePoint' }),
)

export type AppPricePoint = v.InferOutput<typeof AppPricePointSchema>

export const TerritorySchema = v.pipe(
  v.object({
    attributes: v.optional(v.partial(v.object({ currency: v.string() }))),
    id: v.string(),
    links: ResourceLinksSchema,
    type: v.literal('territories'),
  }),
  v.metadata({ ref: 'Territory' }),
)

export type Territory = v.InferOutput<typeof TerritorySchema>

export const AppPricePointResponseSchema = v.pipe(
  v.object({
    data: AppPricePointSchema,
    included: v.optional(v.array(TerritorySchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'AppPricePointResponse' }),
)

export type AppPricePointResponse = v.InferOutput<typeof AppPricePointResponseSchema>

export const AppPricePointsResponseSchema = v.pipe(
  v.object({
    data: v.array(AppPricePointSchema),
    included: v.optional(v.array(TerritorySchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'AppPricePointsResponse' }),
)

export type AppPricePointsResponse = v.InferOutput<typeof AppPricePointsResponseSchema>

export const AppPriceResponseSchema = v.pipe(
  v.object({ data: AppPriceSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'AppPriceResponse' }),
)

export type AppPriceResponse = v.InferOutput<typeof AppPriceResponseSchema>

export const AppPriceTierSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppPriceTier' }),
)

export type AppPriceTier = v.InferOutput<typeof AppPriceTierSchema>

export const AppPriceTierResponseSchema = v.pipe(
  v.object({
    data: AppPriceTierSchema,
    included: v.optional(v.array(AppPricePointSchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'AppPriceTierResponse' }),
)

export type AppPriceTierResponse = v.InferOutput<typeof AppPriceTierResponseSchema>

export const AppPriceTiersResponseSchema = v.pipe(
  v.object({
    data: v.array(AppPriceTierSchema),
    included: v.optional(v.array(AppPricePointSchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'AppPriceTiersResponse' }),
)

export type AppPriceTiersResponse = v.InferOutput<typeof AppPriceTiersResponseSchema>

export const AppPricesResponseSchema = v.pipe(
  v.object({
    data: v.array(AppPriceSchema),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'AppPricesResponse' }),
)

export type AppPricesResponse = v.InferOutput<typeof AppPricesResponseSchema>

export const BetaGroupSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BetaGroup' }),
)

export type BetaGroup = v.InferOutput<typeof BetaGroupSchema>

export const AppStoreVersionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppStoreVersion' }),
)

export type AppStoreVersion = v.InferOutput<typeof AppStoreVersionSchema>

export const PrereleaseVersionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PrereleaseVersion' }),
)

export type PrereleaseVersion = v.InferOutput<typeof PrereleaseVersionSchema>

export const BetaAppLocalizationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BetaAppLocalization' }),
)

export type BetaAppLocalization = v.InferOutput<typeof BetaAppLocalizationSchema>

export const BuildSchema = v.pipe(
  v.object({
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
              data: v.array(
                v.object({ id: v.string(), type: v.literal('betaBuildLocalizations') }),
              ),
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
  }),
  v.metadata({ ref: 'Build' }),
)

export type Build = v.InferOutput<typeof BuildSchema>

export const BetaLicenseAgreementSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BetaLicenseAgreement' }),
)

export type BetaLicenseAgreement = v.InferOutput<typeof BetaLicenseAgreementSchema>

export const BetaAppReviewDetailSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BetaAppReviewDetail' }),
)

export type BetaAppReviewDetail = v.InferOutput<typeof BetaAppReviewDetailSchema>

export const EndUserLicenseAgreementSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EndUserLicenseAgreement' }),
)

export type EndUserLicenseAgreement = v.InferOutput<typeof EndUserLicenseAgreementSchema>

export const InAppPurchaseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'InAppPurchase' }),
)

export type InAppPurchase = v.InferOutput<typeof InAppPurchaseSchema>

export const GameCenterEnabledVersionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'GameCenterEnabledVersion' }),
)

export type GameCenterEnabledVersion = v.InferOutput<typeof GameCenterEnabledVersionSchema>

export const PerfPowerMetricSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'PerfPowerMetric' }),
)

export type PerfPowerMetric = v.InferOutput<typeof PerfPowerMetricSchema>

export const AppResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppResponse' }),
)

export type AppResponse = v.InferOutput<typeof AppResponseSchema>

export const AppScreenshotSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppScreenshot' }),
)

export type AppScreenshot = v.InferOutput<typeof AppScreenshotSchema>

export const AppScreenshotCreateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.object({ fileName: v.string(), fileSize: v.pipe(v.number(), v.integer()) }),
      relationships: v.object({
        appScreenshotSet: v.object({
          data: v.object({ id: v.string(), type: v.literal('appScreenshotSets') }),
        }),
      }),
      type: v.literal('appScreenshots'),
    }),
  }),
  v.metadata({ ref: 'AppScreenshotCreateRequest' }),
)

export type AppScreenshotCreateRequest = v.InferOutput<typeof AppScreenshotCreateRequestSchema>

export const AppScreenshotResponseSchema = v.pipe(
  v.object({ data: AppScreenshotSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'AppScreenshotResponse' }),
)

export type AppScreenshotResponse = v.InferOutput<typeof AppScreenshotResponseSchema>

export const ScreenshotDisplayTypeSchema = v.pipe(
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
  v.metadata({ ref: 'ScreenshotDisplayType' }),
)

export type ScreenshotDisplayType = v.InferOutput<typeof ScreenshotDisplayTypeSchema>

export const AppScreenshotSetSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppScreenshotSet' }),
)

export type AppScreenshotSet = v.InferOutput<typeof AppScreenshotSetSchema>

export const AppScreenshotSetAppScreenshotsLinkagesRequestSchema = v.pipe(
  v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('appScreenshots') })) }),
  v.metadata({ ref: 'AppScreenshotSetAppScreenshotsLinkagesRequest' }),
)

export type AppScreenshotSetAppScreenshotsLinkagesRequest = v.InferOutput<
  typeof AppScreenshotSetAppScreenshotsLinkagesRequestSchema
>

export const AppScreenshotSetAppScreenshotsLinkagesResponseSchema = v.pipe(
  v.object({
    data: v.array(v.object({ id: v.string(), type: v.literal('appScreenshots') })),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'AppScreenshotSetAppScreenshotsLinkagesResponse' }),
)

export type AppScreenshotSetAppScreenshotsLinkagesResponse = v.InferOutput<
  typeof AppScreenshotSetAppScreenshotsLinkagesResponseSchema
>

export const AppScreenshotSetCreateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.object({ screenshotDisplayType: ScreenshotDisplayTypeSchema }),
      relationships: v.object({
        appStoreVersionLocalization: v.object({
          data: v.object({ id: v.string(), type: v.literal('appStoreVersionLocalizations') }),
        }),
      }),
      type: v.literal('appScreenshotSets'),
    }),
  }),
  v.metadata({ ref: 'AppScreenshotSetCreateRequest' }),
)

export type AppScreenshotSetCreateRequest = v.InferOutput<
  typeof AppScreenshotSetCreateRequestSchema
>

export const AppScreenshotSetResponseSchema = v.pipe(
  v.object({
    data: AppScreenshotSetSchema,
    included: v.optional(v.array(AppScreenshotSchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'AppScreenshotSetResponse' }),
)

export type AppScreenshotSetResponse = v.InferOutput<typeof AppScreenshotSetResponseSchema>

export const AppScreenshotSetsResponseSchema = v.pipe(
  v.object({
    data: v.array(AppScreenshotSetSchema),
    included: v.optional(v.array(AppScreenshotSchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'AppScreenshotSetsResponse' }),
)

export type AppScreenshotSetsResponse = v.InferOutput<typeof AppScreenshotSetsResponseSchema>

export const AppScreenshotUpdateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.optional(
        v.partial(v.object({ sourceFileChecksum: v.string(), uploaded: v.boolean() })),
      ),
      id: v.string(),
      type: v.literal('appScreenshots'),
    }),
  }),
  v.metadata({ ref: 'AppScreenshotUpdateRequest' }),
)

export type AppScreenshotUpdateRequest = v.InferOutput<typeof AppScreenshotUpdateRequestSchema>

export const AppScreenshotsResponseSchema = v.pipe(
  v.object({
    data: v.array(AppScreenshotSchema),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'AppScreenshotsResponse' }),
)

export type AppScreenshotsResponse = v.InferOutput<typeof AppScreenshotsResponseSchema>

export const AppStoreReviewAttachmentSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppStoreReviewAttachment' }),
)

export type AppStoreReviewAttachment = v.InferOutput<typeof AppStoreReviewAttachmentSchema>

export const AppStoreReviewAttachmentCreateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.object({ fileName: v.string(), fileSize: v.pipe(v.number(), v.integer()) }),
      relationships: v.object({
        appStoreReviewDetail: v.object({
          data: v.object({ id: v.string(), type: v.literal('appStoreReviewDetails') }),
        }),
      }),
      type: v.literal('appStoreReviewAttachments'),
    }),
  }),
  v.metadata({ ref: 'AppStoreReviewAttachmentCreateRequest' }),
)

export type AppStoreReviewAttachmentCreateRequest = v.InferOutput<
  typeof AppStoreReviewAttachmentCreateRequestSchema
>

export const AppStoreReviewAttachmentResponseSchema = v.pipe(
  v.object({ data: AppStoreReviewAttachmentSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'AppStoreReviewAttachmentResponse' }),
)

export type AppStoreReviewAttachmentResponse = v.InferOutput<
  typeof AppStoreReviewAttachmentResponseSchema
>

export const AppStoreReviewAttachmentUpdateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.optional(
        v.partial(v.object({ sourceFileChecksum: v.string(), uploaded: v.boolean() })),
      ),
      id: v.string(),
      type: v.literal('appStoreReviewAttachments'),
    }),
  }),
  v.metadata({ ref: 'AppStoreReviewAttachmentUpdateRequest' }),
)

export type AppStoreReviewAttachmentUpdateRequest = v.InferOutput<
  typeof AppStoreReviewAttachmentUpdateRequestSchema
>

export const AppStoreReviewAttachmentsResponseSchema = v.pipe(
  v.object({
    data: v.array(AppStoreReviewAttachmentSchema),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'AppStoreReviewAttachmentsResponse' }),
)

export type AppStoreReviewAttachmentsResponse = v.InferOutput<
  typeof AppStoreReviewAttachmentsResponseSchema
>

export const AppStoreReviewDetailSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppStoreReviewDetail' }),
)

export type AppStoreReviewDetail = v.InferOutput<typeof AppStoreReviewDetailSchema>

export const AppStoreReviewDetailCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppStoreReviewDetailCreateRequest' }),
)

export type AppStoreReviewDetailCreateRequest = v.InferOutput<
  typeof AppStoreReviewDetailCreateRequestSchema
>

export const AppStoreReviewDetailResponseSchema = v.pipe(
  v.object({
    data: AppStoreReviewDetailSchema,
    included: v.optional(v.array(AppStoreReviewAttachmentSchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'AppStoreReviewDetailResponse' }),
)

export type AppStoreReviewDetailResponse = v.InferOutput<typeof AppStoreReviewDetailResponseSchema>

export const AppStoreReviewDetailUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppStoreReviewDetailUpdateRequest' }),
)

export type AppStoreReviewDetailUpdateRequest = v.InferOutput<
  typeof AppStoreReviewDetailUpdateRequestSchema
>

export const AppStoreVersionBuildLinkageRequestSchema = v.pipe(
  v.object({ data: v.object({ id: v.string(), type: v.literal('builds') }) }),
  v.metadata({ ref: 'AppStoreVersionBuildLinkageRequest' }),
)

export type AppStoreVersionBuildLinkageRequest = v.InferOutput<
  typeof AppStoreVersionBuildLinkageRequestSchema
>

export const AppStoreVersionBuildLinkageResponseSchema = v.pipe(
  v.object({
    data: v.object({ id: v.string(), type: v.literal('builds') }),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'AppStoreVersionBuildLinkageResponse' }),
)

export type AppStoreVersionBuildLinkageResponse = v.InferOutput<
  typeof AppStoreVersionBuildLinkageResponseSchema
>

export const AppStoreVersionCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppStoreVersionCreateRequest' }),
)

export type AppStoreVersionCreateRequest = v.InferOutput<typeof AppStoreVersionCreateRequestSchema>

export const AppStoreVersionLocalizationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppStoreVersionLocalization' }),
)

export type AppStoreVersionLocalization = v.InferOutput<typeof AppStoreVersionLocalizationSchema>

export const AppStoreVersionLocalizationCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppStoreVersionLocalizationCreateRequest' }),
)

export type AppStoreVersionLocalizationCreateRequest = v.InferOutput<
  typeof AppStoreVersionLocalizationCreateRequestSchema
>

export const AppStoreVersionLocalizationResponseSchema = v.pipe(
  v.object({
    data: AppStoreVersionLocalizationSchema,
    included: v.optional(v.array(v.union([AppScreenshotSetSchema, AppPreviewSetSchema]))),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'AppStoreVersionLocalizationResponse' }),
)

export type AppStoreVersionLocalizationResponse = v.InferOutput<
  typeof AppStoreVersionLocalizationResponseSchema
>

export const AppStoreVersionLocalizationUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppStoreVersionLocalizationUpdateRequest' }),
)

export type AppStoreVersionLocalizationUpdateRequest = v.InferOutput<
  typeof AppStoreVersionLocalizationUpdateRequestSchema
>

export const AppStoreVersionLocalizationsResponseSchema = v.pipe(
  v.object({
    data: v.array(AppStoreVersionLocalizationSchema),
    included: v.optional(v.array(v.union([AppScreenshotSetSchema, AppPreviewSetSchema]))),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'AppStoreVersionLocalizationsResponse' }),
)

export type AppStoreVersionLocalizationsResponse = v.InferOutput<
  typeof AppStoreVersionLocalizationsResponseSchema
>

export const PhasedReleaseStateSchema = v.pipe(
  v.picklist(['INACTIVE', 'ACTIVE', 'PAUSED', 'COMPLETE']),
  v.metadata({ ref: 'PhasedReleaseState' }),
)

export type PhasedReleaseState = v.InferOutput<typeof PhasedReleaseStateSchema>

export const AppStoreVersionPhasedReleaseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppStoreVersionPhasedRelease' }),
)

export type AppStoreVersionPhasedRelease = v.InferOutput<typeof AppStoreVersionPhasedReleaseSchema>

export const AppStoreVersionPhasedReleaseCreateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.optional(v.partial(v.object({ phasedReleaseState: PhasedReleaseStateSchema }))),
      relationships: v.object({
        appStoreVersion: v.object({
          data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
        }),
      }),
      type: v.literal('appStoreVersionPhasedReleases'),
    }),
  }),
  v.metadata({ ref: 'AppStoreVersionPhasedReleaseCreateRequest' }),
)

export type AppStoreVersionPhasedReleaseCreateRequest = v.InferOutput<
  typeof AppStoreVersionPhasedReleaseCreateRequestSchema
>

export const AppStoreVersionPhasedReleaseResponseSchema = v.pipe(
  v.object({ data: AppStoreVersionPhasedReleaseSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'AppStoreVersionPhasedReleaseResponse' }),
)

export type AppStoreVersionPhasedReleaseResponse = v.InferOutput<
  typeof AppStoreVersionPhasedReleaseResponseSchema
>

export const AppStoreVersionPhasedReleaseUpdateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.optional(v.partial(v.object({ phasedReleaseState: PhasedReleaseStateSchema }))),
      id: v.string(),
      type: v.literal('appStoreVersionPhasedReleases'),
    }),
  }),
  v.metadata({ ref: 'AppStoreVersionPhasedReleaseUpdateRequest' }),
)

export type AppStoreVersionPhasedReleaseUpdateRequest = v.InferOutput<
  typeof AppStoreVersionPhasedReleaseUpdateRequestSchema
>

export const RoutingAppCoverageSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'RoutingAppCoverage' }),
)

export type RoutingAppCoverage = v.InferOutput<typeof RoutingAppCoverageSchema>

export const AppStoreVersionSubmissionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppStoreVersionSubmission' }),
)

export type AppStoreVersionSubmission = v.InferOutput<typeof AppStoreVersionSubmissionSchema>

export const IdfaDeclarationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'IdfaDeclaration' }),
)

export type IdfaDeclaration = v.InferOutput<typeof IdfaDeclarationSchema>

export const AppStoreVersionResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppStoreVersionResponse' }),
)

export type AppStoreVersionResponse = v.InferOutput<typeof AppStoreVersionResponseSchema>

export const AppStoreVersionSubmissionCreateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      relationships: v.object({
        appStoreVersion: v.object({
          data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
        }),
      }),
      type: v.literal('appStoreVersionSubmissions'),
    }),
  }),
  v.metadata({ ref: 'AppStoreVersionSubmissionCreateRequest' }),
)

export type AppStoreVersionSubmissionCreateRequest = v.InferOutput<
  typeof AppStoreVersionSubmissionCreateRequestSchema
>

export const AppStoreVersionSubmissionResponseSchema = v.pipe(
  v.object({ data: AppStoreVersionSubmissionSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'AppStoreVersionSubmissionResponse' }),
)

export type AppStoreVersionSubmissionResponse = v.InferOutput<
  typeof AppStoreVersionSubmissionResponseSchema
>

export const AppStoreVersionUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppStoreVersionUpdateRequest' }),
)

export type AppStoreVersionUpdateRequest = v.InferOutput<typeof AppStoreVersionUpdateRequestSchema>

export const AppStoreVersionsResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppStoreVersionsResponse' }),
)

export type AppStoreVersionsResponse = v.InferOutput<typeof AppStoreVersionsResponseSchema>

export const AppUpdateRequestSchema = v.pipe(
  v.object({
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
              v.object({
                data: v.array(v.object({ id: v.string(), type: v.literal('appPrices') })),
              }),
            ),
          }),
        ),
      ),
      type: v.literal('apps'),
    }),
  }),
  v.metadata({ ref: 'AppUpdateRequest' }),
)

export type AppUpdateRequest = v.InferOutput<typeof AppUpdateRequestSchema>

export const AppsResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AppsResponse' }),
)

export type AppsResponse = v.InferOutput<typeof AppsResponseSchema>

export const BetaAppLocalizationCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BetaAppLocalizationCreateRequest' }),
)

export type BetaAppLocalizationCreateRequest = v.InferOutput<
  typeof BetaAppLocalizationCreateRequestSchema
>

export const BetaAppLocalizationResponseSchema = v.pipe(
  v.object({
    data: BetaAppLocalizationSchema,
    included: v.optional(v.array(AppSchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'BetaAppLocalizationResponse' }),
)

export type BetaAppLocalizationResponse = v.InferOutput<typeof BetaAppLocalizationResponseSchema>

export const BetaAppLocalizationUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BetaAppLocalizationUpdateRequest' }),
)

export type BetaAppLocalizationUpdateRequest = v.InferOutput<
  typeof BetaAppLocalizationUpdateRequestSchema
>

export const BetaAppLocalizationsResponseSchema = v.pipe(
  v.object({
    data: v.array(BetaAppLocalizationSchema),
    included: v.optional(v.array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BetaAppLocalizationsResponse' }),
)

export type BetaAppLocalizationsResponse = v.InferOutput<typeof BetaAppLocalizationsResponseSchema>

export const BetaAppReviewDetailResponseSchema = v.pipe(
  v.object({
    data: BetaAppReviewDetailSchema,
    included: v.optional(v.array(AppSchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'BetaAppReviewDetailResponse' }),
)

export type BetaAppReviewDetailResponse = v.InferOutput<typeof BetaAppReviewDetailResponseSchema>

export const BetaAppReviewDetailUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BetaAppReviewDetailUpdateRequest' }),
)

export type BetaAppReviewDetailUpdateRequest = v.InferOutput<
  typeof BetaAppReviewDetailUpdateRequestSchema
>

export const BetaAppReviewDetailsResponseSchema = v.pipe(
  v.object({
    data: v.array(BetaAppReviewDetailSchema),
    included: v.optional(v.array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BetaAppReviewDetailsResponse' }),
)

export type BetaAppReviewDetailsResponse = v.InferOutput<typeof BetaAppReviewDetailsResponseSchema>

export const BetaReviewStateSchema = v.pipe(
  v.picklist(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED']),
  v.metadata({ ref: 'BetaReviewState' }),
)

export type BetaReviewState = v.InferOutput<typeof BetaReviewStateSchema>

export const BetaAppReviewSubmissionSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BetaAppReviewSubmission' }),
)

export type BetaAppReviewSubmission = v.InferOutput<typeof BetaAppReviewSubmissionSchema>

export const BetaAppReviewSubmissionCreateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      relationships: v.object({
        build: v.object({ data: v.object({ id: v.string(), type: v.literal('builds') }) }),
      }),
      type: v.literal('betaAppReviewSubmissions'),
    }),
  }),
  v.metadata({ ref: 'BetaAppReviewSubmissionCreateRequest' }),
)

export type BetaAppReviewSubmissionCreateRequest = v.InferOutput<
  typeof BetaAppReviewSubmissionCreateRequestSchema
>

export const BetaAppReviewSubmissionResponseSchema = v.pipe(
  v.object({
    data: BetaAppReviewSubmissionSchema,
    included: v.optional(v.array(BuildSchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'BetaAppReviewSubmissionResponse' }),
)

export type BetaAppReviewSubmissionResponse = v.InferOutput<
  typeof BetaAppReviewSubmissionResponseSchema
>

export const BetaAppReviewSubmissionsResponseSchema = v.pipe(
  v.object({
    data: v.array(BetaAppReviewSubmissionSchema),
    included: v.optional(v.array(BuildSchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BetaAppReviewSubmissionsResponse' }),
)

export type BetaAppReviewSubmissionsResponse = v.InferOutput<
  typeof BetaAppReviewSubmissionsResponseSchema
>

export const BetaBuildLocalizationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BetaBuildLocalization' }),
)

export type BetaBuildLocalization = v.InferOutput<typeof BetaBuildLocalizationSchema>

export const BetaBuildLocalizationCreateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.object({ locale: v.string(), whatsNew: v.optional(v.string()) }),
      relationships: v.object({
        build: v.object({ data: v.object({ id: v.string(), type: v.literal('builds') }) }),
      }),
      type: v.literal('betaBuildLocalizations'),
    }),
  }),
  v.metadata({ ref: 'BetaBuildLocalizationCreateRequest' }),
)

export type BetaBuildLocalizationCreateRequest = v.InferOutput<
  typeof BetaBuildLocalizationCreateRequestSchema
>

export const BetaBuildLocalizationResponseSchema = v.pipe(
  v.object({
    data: BetaBuildLocalizationSchema,
    included: v.optional(v.array(BuildSchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'BetaBuildLocalizationResponse' }),
)

export type BetaBuildLocalizationResponse = v.InferOutput<
  typeof BetaBuildLocalizationResponseSchema
>

export const BetaBuildLocalizationUpdateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.optional(v.partial(v.object({ whatsNew: v.string() }))),
      id: v.string(),
      type: v.literal('betaBuildLocalizations'),
    }),
  }),
  v.metadata({ ref: 'BetaBuildLocalizationUpdateRequest' }),
)

export type BetaBuildLocalizationUpdateRequest = v.InferOutput<
  typeof BetaBuildLocalizationUpdateRequestSchema
>

export const BetaBuildLocalizationsResponseSchema = v.pipe(
  v.object({
    data: v.array(BetaBuildLocalizationSchema),
    included: v.optional(v.array(BuildSchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BetaBuildLocalizationsResponse' }),
)

export type BetaBuildLocalizationsResponse = v.InferOutput<
  typeof BetaBuildLocalizationsResponseSchema
>

export const BetaGroupBetaTestersLinkagesRequestSchema = v.pipe(
  v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })) }),
  v.metadata({ ref: 'BetaGroupBetaTestersLinkagesRequest' }),
)

export type BetaGroupBetaTestersLinkagesRequest = v.InferOutput<
  typeof BetaGroupBetaTestersLinkagesRequestSchema
>

export const BetaGroupBetaTestersLinkagesResponseSchema = v.pipe(
  v.object({
    data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BetaGroupBetaTestersLinkagesResponse' }),
)

export type BetaGroupBetaTestersLinkagesResponse = v.InferOutput<
  typeof BetaGroupBetaTestersLinkagesResponseSchema
>

export const BetaGroupBuildsLinkagesRequestSchema = v.pipe(
  v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('builds') })) }),
  v.metadata({ ref: 'BetaGroupBuildsLinkagesRequest' }),
)

export type BetaGroupBuildsLinkagesRequest = v.InferOutput<
  typeof BetaGroupBuildsLinkagesRequestSchema
>

export const BetaGroupBuildsLinkagesResponseSchema = v.pipe(
  v.object({
    data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BetaGroupBuildsLinkagesResponse' }),
)

export type BetaGroupBuildsLinkagesResponse = v.InferOutput<
  typeof BetaGroupBuildsLinkagesResponseSchema
>

export const BetaGroupCreateRequestSchema = v.pipe(
  v.object({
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
            v.object({
              data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
            }),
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
  }),
  v.metadata({ ref: 'BetaGroupCreateRequest' }),
)

export type BetaGroupCreateRequest = v.InferOutput<typeof BetaGroupCreateRequestSchema>

export const BetaInviteTypeSchema = v.pipe(
  v.picklist(['EMAIL', 'PUBLIC_LINK']),
  v.metadata({ ref: 'BetaInviteType' }),
)

export type BetaInviteType = v.InferOutput<typeof BetaInviteTypeSchema>

export const BetaTesterSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BetaTester' }),
)

export type BetaTester = v.InferOutput<typeof BetaTesterSchema>

export const BetaGroupResponseSchema = v.pipe(
  v.object({
    data: BetaGroupSchema,
    included: v.optional(v.array(v.union([AppSchema, BuildSchema, BetaTesterSchema]))),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'BetaGroupResponse' }),
)

export type BetaGroupResponse = v.InferOutput<typeof BetaGroupResponseSchema>

export const BetaGroupUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BetaGroupUpdateRequest' }),
)

export type BetaGroupUpdateRequest = v.InferOutput<typeof BetaGroupUpdateRequestSchema>

export const BetaGroupsResponseSchema = v.pipe(
  v.object({
    data: v.array(BetaGroupSchema),
    included: v.optional(v.array(v.union([AppSchema, BuildSchema, BetaTesterSchema]))),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BetaGroupsResponse' }),
)

export type BetaGroupsResponse = v.InferOutput<typeof BetaGroupsResponseSchema>

export const BetaLicenseAgreementResponseSchema = v.pipe(
  v.object({
    data: BetaLicenseAgreementSchema,
    included: v.optional(v.array(AppSchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'BetaLicenseAgreementResponse' }),
)

export type BetaLicenseAgreementResponse = v.InferOutput<typeof BetaLicenseAgreementResponseSchema>

export const BetaLicenseAgreementUpdateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.optional(v.partial(v.object({ agreementText: v.string() }))),
      id: v.string(),
      type: v.literal('betaLicenseAgreements'),
    }),
  }),
  v.metadata({ ref: 'BetaLicenseAgreementUpdateRequest' }),
)

export type BetaLicenseAgreementUpdateRequest = v.InferOutput<
  typeof BetaLicenseAgreementUpdateRequestSchema
>

export const BetaLicenseAgreementsResponseSchema = v.pipe(
  v.object({
    data: v.array(BetaLicenseAgreementSchema),
    included: v.optional(v.array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BetaLicenseAgreementsResponse' }),
)

export type BetaLicenseAgreementsResponse = v.InferOutput<
  typeof BetaLicenseAgreementsResponseSchema
>

export const BetaTesterAppsLinkagesRequestSchema = v.pipe(
  v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('apps') })) }),
  v.metadata({ ref: 'BetaTesterAppsLinkagesRequest' }),
)

export type BetaTesterAppsLinkagesRequest = v.InferOutput<
  typeof BetaTesterAppsLinkagesRequestSchema
>

export const BetaTesterAppsLinkagesResponseSchema = v.pipe(
  v.object({
    data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BetaTesterAppsLinkagesResponse' }),
)

export type BetaTesterAppsLinkagesResponse = v.InferOutput<
  typeof BetaTesterAppsLinkagesResponseSchema
>

export const BetaTesterBetaGroupsLinkagesRequestSchema = v.pipe(
  v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })) }),
  v.metadata({ ref: 'BetaTesterBetaGroupsLinkagesRequest' }),
)

export type BetaTesterBetaGroupsLinkagesRequest = v.InferOutput<
  typeof BetaTesterBetaGroupsLinkagesRequestSchema
>

export const BetaTesterBetaGroupsLinkagesResponseSchema = v.pipe(
  v.object({
    data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BetaTesterBetaGroupsLinkagesResponse' }),
)

export type BetaTesterBetaGroupsLinkagesResponse = v.InferOutput<
  typeof BetaTesterBetaGroupsLinkagesResponseSchema
>

export const BetaTesterBuildsLinkagesRequestSchema = v.pipe(
  v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('builds') })) }),
  v.metadata({ ref: 'BetaTesterBuildsLinkagesRequest' }),
)

export type BetaTesterBuildsLinkagesRequest = v.InferOutput<
  typeof BetaTesterBuildsLinkagesRequestSchema
>

export const BetaTesterBuildsLinkagesResponseSchema = v.pipe(
  v.object({
    data: v.array(v.object({ id: v.string(), type: v.literal('builds') })),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BetaTesterBuildsLinkagesResponse' }),
)

export type BetaTesterBuildsLinkagesResponse = v.InferOutput<
  typeof BetaTesterBuildsLinkagesResponseSchema
>

export const BetaTesterCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BetaTesterCreateRequest' }),
)

export type BetaTesterCreateRequest = v.InferOutput<typeof BetaTesterCreateRequestSchema>

export const BetaTesterInvitationSchema = v.pipe(
  v.object({
    id: v.string(),
    links: ResourceLinksSchema,
    type: v.literal('betaTesterInvitations'),
  }),
  v.metadata({ ref: 'BetaTesterInvitation' }),
)

export type BetaTesterInvitation = v.InferOutput<typeof BetaTesterInvitationSchema>

export const BetaTesterInvitationCreateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      relationships: v.object({
        app: v.object({ data: v.object({ id: v.string(), type: v.literal('apps') }) }),
        betaTester: v.object({
          data: v.object({ id: v.string(), type: v.literal('betaTesters') }),
        }),
      }),
      type: v.literal('betaTesterInvitations'),
    }),
  }),
  v.metadata({ ref: 'BetaTesterInvitationCreateRequest' }),
)

export type BetaTesterInvitationCreateRequest = v.InferOutput<
  typeof BetaTesterInvitationCreateRequestSchema
>

export const BetaTesterInvitationResponseSchema = v.pipe(
  v.object({ data: BetaTesterInvitationSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'BetaTesterInvitationResponse' }),
)

export type BetaTesterInvitationResponse = v.InferOutput<typeof BetaTesterInvitationResponseSchema>

export const BetaTesterResponseSchema = v.pipe(
  v.object({
    data: BetaTesterSchema,
    included: v.optional(v.array(v.union([AppSchema, BetaGroupSchema, BuildSchema]))),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'BetaTesterResponse' }),
)

export type BetaTesterResponse = v.InferOutput<typeof BetaTesterResponseSchema>

export const BetaTestersResponseSchema = v.pipe(
  v.object({
    data: v.array(BetaTesterSchema),
    included: v.optional(v.array(v.union([AppSchema, BetaGroupSchema, BuildSchema]))),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BetaTestersResponse' }),
)

export type BetaTestersResponse = v.InferOutput<typeof BetaTestersResponseSchema>

export const BuildAppEncryptionDeclarationLinkageRequestSchema = v.pipe(
  v.object({ data: v.object({ id: v.string(), type: v.literal('appEncryptionDeclarations') }) }),
  v.metadata({ ref: 'BuildAppEncryptionDeclarationLinkageRequest' }),
)

export type BuildAppEncryptionDeclarationLinkageRequest = v.InferOutput<
  typeof BuildAppEncryptionDeclarationLinkageRequestSchema
>

export const BuildAppEncryptionDeclarationLinkageResponseSchema = v.pipe(
  v.object({
    data: v.object({ id: v.string(), type: v.literal('appEncryptionDeclarations') }),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'BuildAppEncryptionDeclarationLinkageResponse' }),
)

export type BuildAppEncryptionDeclarationLinkageResponse = v.InferOutput<
  typeof BuildAppEncryptionDeclarationLinkageResponseSchema
>

export const ExternalBetaStateSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ExternalBetaState' }),
)

export type ExternalBetaState = v.InferOutput<typeof ExternalBetaStateSchema>

export const InternalBetaStateSchema = v.pipe(
  v.picklist([
    'PROCESSING',
    'PROCESSING_EXCEPTION',
    'MISSING_EXPORT_COMPLIANCE',
    'READY_FOR_BETA_TESTING',
    'IN_BETA_TESTING',
    'EXPIRED',
    'IN_EXPORT_COMPLIANCE_REVIEW',
  ]),
  v.metadata({ ref: 'InternalBetaState' }),
)

export type InternalBetaState = v.InferOutput<typeof InternalBetaStateSchema>

export const BuildBetaDetailSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BuildBetaDetail' }),
)

export type BuildBetaDetail = v.InferOutput<typeof BuildBetaDetailSchema>

export const BuildBetaDetailResponseSchema = v.pipe(
  v.object({
    data: BuildBetaDetailSchema,
    included: v.optional(v.array(BuildSchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'BuildBetaDetailResponse' }),
)

export type BuildBetaDetailResponse = v.InferOutput<typeof BuildBetaDetailResponseSchema>

export const BuildBetaDetailUpdateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.optional(v.partial(v.object({ autoNotifyEnabled: v.boolean() }))),
      id: v.string(),
      type: v.literal('buildBetaDetails'),
    }),
  }),
  v.metadata({ ref: 'BuildBetaDetailUpdateRequest' }),
)

export type BuildBetaDetailUpdateRequest = v.InferOutput<typeof BuildBetaDetailUpdateRequestSchema>

export const BuildBetaDetailsResponseSchema = v.pipe(
  v.object({
    data: v.array(BuildBetaDetailSchema),
    included: v.optional(v.array(BuildSchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BuildBetaDetailsResponse' }),
)

export type BuildBetaDetailsResponse = v.InferOutput<typeof BuildBetaDetailsResponseSchema>

export const BuildBetaGroupsLinkagesRequestSchema = v.pipe(
  v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('betaGroups') })) }),
  v.metadata({ ref: 'BuildBetaGroupsLinkagesRequest' }),
)

export type BuildBetaGroupsLinkagesRequest = v.InferOutput<
  typeof BuildBetaGroupsLinkagesRequestSchema
>

export const BuildBetaNotificationSchema = v.pipe(
  v.object({
    id: v.string(),
    links: ResourceLinksSchema,
    type: v.literal('buildBetaNotifications'),
  }),
  v.metadata({ ref: 'BuildBetaNotification' }),
)

export type BuildBetaNotification = v.InferOutput<typeof BuildBetaNotificationSchema>

export const BuildBetaNotificationCreateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      relationships: v.object({
        build: v.object({ data: v.object({ id: v.string(), type: v.literal('builds') }) }),
      }),
      type: v.literal('buildBetaNotifications'),
    }),
  }),
  v.metadata({ ref: 'BuildBetaNotificationCreateRequest' }),
)

export type BuildBetaNotificationCreateRequest = v.InferOutput<
  typeof BuildBetaNotificationCreateRequestSchema
>

export const BuildBetaNotificationResponseSchema = v.pipe(
  v.object({ data: BuildBetaNotificationSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'BuildBetaNotificationResponse' }),
)

export type BuildBetaNotificationResponse = v.InferOutput<
  typeof BuildBetaNotificationResponseSchema
>

export const IconAssetTypeSchema = v.pipe(
  v.picklist([
    'APP_STORE',
    'MESSAGES_APP_STORE',
    'WATCH_APP_STORE',
    'TV_OS_HOME_SCREEN',
    'TV_OS_TOP_SHELF',
  ]),
  v.metadata({ ref: 'IconAssetType' }),
)

export type IconAssetType = v.InferOutput<typeof IconAssetTypeSchema>

export const BuildIconSchema = v.pipe(
  v.object({
    attributes: v.optional(
      v.partial(v.object({ iconAsset: ImageAssetSchema, iconType: IconAssetTypeSchema })),
    ),
    id: v.string(),
    links: ResourceLinksSchema,
    type: v.literal('buildIcons'),
  }),
  v.metadata({ ref: 'BuildIcon' }),
)

export type BuildIcon = v.InferOutput<typeof BuildIconSchema>

export const BuildIconsResponseSchema = v.pipe(
  v.object({
    data: v.array(BuildIconSchema),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BuildIconsResponse' }),
)

export type BuildIconsResponse = v.InferOutput<typeof BuildIconsResponseSchema>

export const BuildIndividualTestersLinkagesRequestSchema = v.pipe(
  v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })) }),
  v.metadata({ ref: 'BuildIndividualTestersLinkagesRequest' }),
)

export type BuildIndividualTestersLinkagesRequest = v.InferOutput<
  typeof BuildIndividualTestersLinkagesRequestSchema
>

export const BuildIndividualTestersLinkagesResponseSchema = v.pipe(
  v.object({
    data: v.array(v.object({ id: v.string(), type: v.literal('betaTesters') })),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BuildIndividualTestersLinkagesResponse' }),
)

export type BuildIndividualTestersLinkagesResponse = v.InferOutput<
  typeof BuildIndividualTestersLinkagesResponseSchema
>

export const DiagnosticSignatureSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'DiagnosticSignature' }),
)

export type DiagnosticSignature = v.InferOutput<typeof DiagnosticSignatureSchema>

export const BuildResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BuildResponse' }),
)

export type BuildResponse = v.InferOutput<typeof BuildResponseSchema>

export const BuildUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BuildUpdateRequest' }),
)

export type BuildUpdateRequest = v.InferOutput<typeof BuildUpdateRequestSchema>

export const BuildsResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BuildsResponse' }),
)

export type BuildsResponse = v.InferOutput<typeof BuildsResponseSchema>

export const BundleIdPlatformSchema = v.pipe(
  v.picklist(['IOS', 'MAC_OS']),
  v.metadata({ ref: 'BundleIdPlatform' }),
)

export type BundleIdPlatform = v.InferOutput<typeof BundleIdPlatformSchema>

export const BundleIdSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BundleId' }),
)

export type BundleId = v.InferOutput<typeof BundleIdSchema>

export const CapabilityTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'CapabilityType' }),
)

export type CapabilityType = v.InferOutput<typeof CapabilityTypeSchema>

export const CapabilityOptionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CapabilityOption' }),
)

export type CapabilityOption = v.InferOutput<typeof CapabilityOptionSchema>

export const CapabilitySettingSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CapabilitySetting' }),
)

export type CapabilitySetting = v.InferOutput<typeof CapabilitySettingSchema>

export const BundleIdCapabilitySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BundleIdCapability' }),
)

export type BundleIdCapability = v.InferOutput<typeof BundleIdCapabilitySchema>

export const BundleIdCapabilitiesResponseSchema = v.pipe(
  v.object({
    data: v.array(BundleIdCapabilitySchema),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BundleIdCapabilitiesResponse' }),
)

export type BundleIdCapabilitiesResponse = v.InferOutput<typeof BundleIdCapabilitiesResponseSchema>

export const BundleIdCapabilityCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BundleIdCapabilityCreateRequest' }),
)

export type BundleIdCapabilityCreateRequest = v.InferOutput<
  typeof BundleIdCapabilityCreateRequestSchema
>

export const BundleIdCapabilityResponseSchema = v.pipe(
  v.object({ data: BundleIdCapabilitySchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'BundleIdCapabilityResponse' }),
)

export type BundleIdCapabilityResponse = v.InferOutput<typeof BundleIdCapabilityResponseSchema>

export const BundleIdCapabilityUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'BundleIdCapabilityUpdateRequest' }),
)

export type BundleIdCapabilityUpdateRequest = v.InferOutput<
  typeof BundleIdCapabilityUpdateRequestSchema
>

export const BundleIdCreateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.object({
        identifier: v.string(),
        name: v.string(),
        platform: BundleIdPlatformSchema,
        seedId: v.optional(v.string()),
      }),
      type: v.literal('bundleIds'),
    }),
  }),
  v.metadata({ ref: 'BundleIdCreateRequest' }),
)

export type BundleIdCreateRequest = v.InferOutput<typeof BundleIdCreateRequestSchema>

export const ProfileSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Profile' }),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const BundleIdResponseSchema = v.pipe(
  v.object({
    data: BundleIdSchema,
    included: v.optional(v.array(v.union([ProfileSchema, BundleIdCapabilitySchema, AppSchema]))),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'BundleIdResponse' }),
)

export type BundleIdResponse = v.InferOutput<typeof BundleIdResponseSchema>

export const BundleIdUpdateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.optional(v.partial(v.object({ name: v.string() }))),
      id: v.string(),
      type: v.literal('bundleIds'),
    }),
  }),
  v.metadata({ ref: 'BundleIdUpdateRequest' }),
)

export type BundleIdUpdateRequest = v.InferOutput<typeof BundleIdUpdateRequestSchema>

export const BundleIdsResponseSchema = v.pipe(
  v.object({
    data: v.array(BundleIdSchema),
    included: v.optional(v.array(v.union([ProfileSchema, BundleIdCapabilitySchema, AppSchema]))),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'BundleIdsResponse' }),
)

export type BundleIdsResponse = v.InferOutput<typeof BundleIdsResponseSchema>

export const CertificateTypeSchema = v.pipe(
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
  v.metadata({ ref: 'CertificateType' }),
)

export type CertificateType = v.InferOutput<typeof CertificateTypeSchema>

export const CertificateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Certificate' }),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const CertificateCreateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.object({ certificateType: CertificateTypeSchema, csrContent: v.string() }),
      type: v.literal('certificates'),
    }),
  }),
  v.metadata({ ref: 'CertificateCreateRequest' }),
)

export type CertificateCreateRequest = v.InferOutput<typeof CertificateCreateRequestSchema>

export const CertificateResponseSchema = v.pipe(
  v.object({ data: CertificateSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'CertificateResponse' }),
)

export type CertificateResponse = v.InferOutput<typeof CertificateResponseSchema>

export const CertificatesResponseSchema = v.pipe(
  v.object({
    data: v.array(CertificateSchema),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'CertificatesResponse' }),
)

export type CertificatesResponse = v.InferOutput<typeof CertificatesResponseSchema>

export const DeviceSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const DeviceCreateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.object({
        name: v.string(),
        platform: BundleIdPlatformSchema,
        udid: v.string(),
      }),
      type: v.literal('devices'),
    }),
  }),
  v.metadata({ ref: 'DeviceCreateRequest' }),
)

export type DeviceCreateRequest = v.InferOutput<typeof DeviceCreateRequestSchema>

export const DeviceResponseSchema = v.pipe(
  v.object({ data: DeviceSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'DeviceResponse' }),
)

export type DeviceResponse = v.InferOutput<typeof DeviceResponseSchema>

export const DeviceUpdateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.optional(
        v.partial(v.object({ name: v.string(), status: v.picklist(['ENABLED', 'DISABLED']) })),
      ),
      id: v.string(),
      type: v.literal('devices'),
    }),
  }),
  v.metadata({ ref: 'DeviceUpdateRequest' }),
)

export type DeviceUpdateRequest = v.InferOutput<typeof DeviceUpdateRequestSchema>

export const DevicesResponseSchema = v.pipe(
  v.object({
    data: v.array(DeviceSchema),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'DevicesResponse' }),
)

export type DevicesResponse = v.InferOutput<typeof DevicesResponseSchema>

export const DiagnosticLogSchema = v.pipe(
  v.object({ id: v.string(), links: ResourceLinksSchema, type: v.literal('diagnosticLogs') }),
  v.metadata({ ref: 'DiagnosticLog' }),
)

export type DiagnosticLog = v.InferOutput<typeof DiagnosticLogSchema>

export const DiagnosticLogsResponseSchema = v.pipe(
  v.object({
    data: v.array(DiagnosticLogSchema),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'DiagnosticLogsResponse' }),
)

export type DiagnosticLogsResponse = v.InferOutput<typeof DiagnosticLogsResponseSchema>

export const DiagnosticSignaturesResponseSchema = v.pipe(
  v.object({
    data: v.array(DiagnosticSignatureSchema),
    included: v.optional(v.array(DiagnosticLogSchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'DiagnosticSignaturesResponse' }),
)

export type DiagnosticSignaturesResponse = v.InferOutput<typeof DiagnosticSignaturesResponseSchema>

export const EndUserLicenseAgreementCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EndUserLicenseAgreementCreateRequest' }),
)

export type EndUserLicenseAgreementCreateRequest = v.InferOutput<
  typeof EndUserLicenseAgreementCreateRequestSchema
>

export const EndUserLicenseAgreementResponseSchema = v.pipe(
  v.object({
    data: EndUserLicenseAgreementSchema,
    included: v.optional(v.array(TerritorySchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'EndUserLicenseAgreementResponse' }),
)

export type EndUserLicenseAgreementResponse = v.InferOutput<
  typeof EndUserLicenseAgreementResponseSchema
>

export const EndUserLicenseAgreementUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'EndUserLicenseAgreementUpdateRequest' }),
)

export type EndUserLicenseAgreementUpdateRequest = v.InferOutput<
  typeof EndUserLicenseAgreementUpdateRequestSchema
>

export const ErrorResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema = v.pipe(
  v.object({
    data: v.array(v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') })),
  }),
  v.metadata({ ref: 'GameCenterEnabledVersionCompatibleVersionsLinkagesRequest' }),
)

export type GameCenterEnabledVersionCompatibleVersionsLinkagesRequest = v.InferOutput<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema
>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema = v.pipe(
  v.object({
    data: v.array(v.object({ id: v.string(), type: v.literal('gameCenterEnabledVersions') })),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'GameCenterEnabledVersionCompatibleVersionsLinkagesResponse' }),
)

export type GameCenterEnabledVersionCompatibleVersionsLinkagesResponse = v.InferOutput<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema
>

export const GameCenterEnabledVersionsResponseSchema = v.pipe(
  v.object({
    data: v.array(GameCenterEnabledVersionSchema),
    included: v.optional(v.array(GameCenterEnabledVersionSchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'GameCenterEnabledVersionsResponse' }),
)

export type GameCenterEnabledVersionsResponse = v.InferOutput<
  typeof GameCenterEnabledVersionsResponseSchema
>

export const IdfaDeclarationCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'IdfaDeclarationCreateRequest' }),
)

export type IdfaDeclarationCreateRequest = v.InferOutput<typeof IdfaDeclarationCreateRequestSchema>

export const IdfaDeclarationResponseSchema = v.pipe(
  v.object({ data: IdfaDeclarationSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'IdfaDeclarationResponse' }),
)

export type IdfaDeclarationResponse = v.InferOutput<typeof IdfaDeclarationResponseSchema>

export const IdfaDeclarationUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'IdfaDeclarationUpdateRequest' }),
)

export type IdfaDeclarationUpdateRequest = v.InferOutput<typeof IdfaDeclarationUpdateRequestSchema>

export const InAppPurchaseResponseSchema = v.pipe(
  v.object({ data: InAppPurchaseSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'InAppPurchaseResponse' }),
)

export type InAppPurchaseResponse = v.InferOutput<typeof InAppPurchaseResponseSchema>

export const InAppPurchasesResponseSchema = v.pipe(
  v.object({
    data: v.array(InAppPurchaseSchema),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'InAppPurchasesResponse' }),
)

export type InAppPurchasesResponse = v.InferOutput<typeof InAppPurchasesResponseSchema>

export const PerfPowerMetricsResponseSchema = v.pipe(
  v.object({
    data: v.array(PerfPowerMetricSchema),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'PerfPowerMetricsResponse' }),
)

export type PerfPowerMetricsResponse = v.InferOutput<typeof PerfPowerMetricsResponseSchema>

export const PreReleaseVersionsResponseSchema = v.pipe(
  v.object({
    data: v.array(PrereleaseVersionSchema),
    included: v.optional(v.array(v.union([BuildSchema, AppSchema]))),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'PreReleaseVersionsResponse' }),
)

export type PreReleaseVersionsResponse = v.InferOutput<typeof PreReleaseVersionsResponseSchema>

export const PrereleaseVersionResponseSchema = v.pipe(
  v.object({
    data: PrereleaseVersionSchema,
    included: v.optional(v.array(v.union([BuildSchema, AppSchema]))),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'PrereleaseVersionResponse' }),
)

export type PrereleaseVersionResponse = v.InferOutput<typeof PrereleaseVersionResponseSchema>

export const ProfileCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ProfileCreateRequest' }),
)

export type ProfileCreateRequest = v.InferOutput<typeof ProfileCreateRequestSchema>

export const ProfileResponseSchema = v.pipe(
  v.object({
    data: ProfileSchema,
    included: v.optional(v.array(v.union([BundleIdSchema, DeviceSchema, CertificateSchema]))),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'ProfileResponse' }),
)

export type ProfileResponse = v.InferOutput<typeof ProfileResponseSchema>

export const ProfilesResponseSchema = v.pipe(
  v.object({
    data: v.array(ProfileSchema),
    included: v.optional(v.array(v.union([BundleIdSchema, DeviceSchema, CertificateSchema]))),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'ProfilesResponse' }),
)

export type ProfilesResponse = v.InferOutput<typeof ProfilesResponseSchema>

export const RoutingAppCoverageCreateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.object({ fileName: v.string(), fileSize: v.pipe(v.number(), v.integer()) }),
      relationships: v.object({
        appStoreVersion: v.object({
          data: v.object({ id: v.string(), type: v.literal('appStoreVersions') }),
        }),
      }),
      type: v.literal('routingAppCoverages'),
    }),
  }),
  v.metadata({ ref: 'RoutingAppCoverageCreateRequest' }),
)

export type RoutingAppCoverageCreateRequest = v.InferOutput<
  typeof RoutingAppCoverageCreateRequestSchema
>

export const RoutingAppCoverageResponseSchema = v.pipe(
  v.object({ data: RoutingAppCoverageSchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'RoutingAppCoverageResponse' }),
)

export type RoutingAppCoverageResponse = v.InferOutput<typeof RoutingAppCoverageResponseSchema>

export const RoutingAppCoverageUpdateRequestSchema = v.pipe(
  v.object({
    data: v.object({
      attributes: v.optional(
        v.partial(v.object({ sourceFileChecksum: v.string(), uploaded: v.boolean() })),
      ),
      id: v.string(),
      type: v.literal('routingAppCoverages'),
    }),
  }),
  v.metadata({ ref: 'RoutingAppCoverageUpdateRequest' }),
)

export type RoutingAppCoverageUpdateRequest = v.InferOutput<
  typeof RoutingAppCoverageUpdateRequestSchema
>

export const TerritoriesResponseSchema = v.pipe(
  v.object({
    data: v.array(TerritorySchema),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'TerritoriesResponse' }),
)

export type TerritoriesResponse = v.InferOutput<typeof TerritoriesResponseSchema>

export const TerritoryResponseSchema = v.pipe(
  v.object({ data: TerritorySchema, links: DocumentLinksSchema }),
  v.metadata({ ref: 'TerritoryResponse' }),
)

export type TerritoryResponse = v.InferOutput<typeof TerritoryResponseSchema>

export const UserRoleSchema = v.pipe(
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
  v.metadata({ ref: 'UserRole' }),
)

export type UserRole = v.InferOutput<typeof UserRoleSchema>

export const UserSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserInvitationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UserInvitation' }),
)

export type UserInvitation = v.InferOutput<typeof UserInvitationSchema>

export const UserInvitationCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UserInvitationCreateRequest' }),
)

export type UserInvitationCreateRequest = v.InferOutput<typeof UserInvitationCreateRequestSchema>

export const UserInvitationResponseSchema = v.pipe(
  v.object({
    data: UserInvitationSchema,
    included: v.optional(v.array(AppSchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'UserInvitationResponse' }),
)

export type UserInvitationResponse = v.InferOutput<typeof UserInvitationResponseSchema>

export const UserInvitationsResponseSchema = v.pipe(
  v.object({
    data: v.array(UserInvitationSchema),
    included: v.optional(v.array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'UserInvitationsResponse' }),
)

export type UserInvitationsResponse = v.InferOutput<typeof UserInvitationsResponseSchema>

export const UserResponseSchema = v.pipe(
  v.object({
    data: UserSchema,
    included: v.optional(v.array(AppSchema)),
    links: DocumentLinksSchema,
  }),
  v.metadata({ ref: 'UserResponse' }),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const UserUpdateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UserUpdateRequest' }),
)

export type UserUpdateRequest = v.InferOutput<typeof UserUpdateRequestSchema>

export const UserVisibleAppsLinkagesRequestSchema = v.pipe(
  v.object({ data: v.array(v.object({ id: v.string(), type: v.literal('apps') })) }),
  v.metadata({ ref: 'UserVisibleAppsLinkagesRequest' }),
)

export type UserVisibleAppsLinkagesRequest = v.InferOutput<
  typeof UserVisibleAppsLinkagesRequestSchema
>

export const UserVisibleAppsLinkagesResponseSchema = v.pipe(
  v.object({
    data: v.array(v.object({ id: v.string(), type: v.literal('apps') })),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'UserVisibleAppsLinkagesResponse' }),
)

export type UserVisibleAppsLinkagesResponse = v.InferOutput<
  typeof UserVisibleAppsLinkagesResponseSchema
>

export const UsersResponseSchema = v.pipe(
  v.object({
    data: v.array(UserSchema),
    included: v.optional(v.array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: v.optional(PagingInformationSchema),
  }),
  v.metadata({ ref: 'UsersResponse' }),
)

export type UsersResponse = v.InferOutput<typeof UsersResponseSchema>

export const ItcBearerTokenSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
