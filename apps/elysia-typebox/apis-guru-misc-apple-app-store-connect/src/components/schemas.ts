import { t } from 'elysia'

export const KidsAgeBandSchema = t.UnionEnum(['FIVE_AND_UNDER', 'SIX_TO_EIGHT', 'NINE_TO_ELEVEN'], {
  default: undefined,
})

export const ResourceLinksSchema = t.Object({ self: t.String({ format: 'uri-reference' }) })

export const AgeRatingDeclarationSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        alcoholTobaccoOrDrugUseOrReferences: t.Optional(
          t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
            default: undefined,
          }),
        ),
        contests: t.Optional(
          t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
            default: undefined,
          }),
        ),
        gambling: t.Optional(t.Boolean()),
        gamblingAndContests: t.Optional(t.Boolean({ deprecated: true })),
        gamblingSimulated: t.Optional(
          t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
            default: undefined,
          }),
        ),
        horrorOrFearThemes: t.Optional(
          t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
            default: undefined,
          }),
        ),
        kidsAgeBand: t.Optional(KidsAgeBandSchema),
        matureOrSuggestiveThemes: t.Optional(
          t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
            default: undefined,
          }),
        ),
        medicalOrTreatmentInformation: t.Optional(
          t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
            default: undefined,
          }),
        ),
        profanityOrCrudeHumor: t.Optional(
          t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
            default: undefined,
          }),
        ),
        seventeenPlus: t.Optional(t.Boolean()),
        sexualContentGraphicAndNudity: t.Optional(
          t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
            default: undefined,
          }),
        ),
        sexualContentOrNudity: t.Optional(
          t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
            default: undefined,
          }),
        ),
        unrestrictedWebAccess: t.Optional(t.Boolean()),
        violenceCartoonOrFantasy: t.Optional(
          t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
            default: undefined,
          }),
        ),
        violenceRealistic: t.Optional(
          t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
            default: undefined,
          }),
        ),
        violenceRealisticProlongedGraphicOrSadistic: t.Optional(
          t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
            default: undefined,
          }),
        ),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    type: t.Literal('ageRatingDeclarations'),
  },
  { title: 'AgeRatingDeclaration' },
)

export const DocumentLinksSchema = t.Object({ self: t.String({ format: 'uri-reference' }) })

export const AgeRatingDeclarationResponseSchema = t.Object(
  { data: AgeRatingDeclarationSchema, links: DocumentLinksSchema },
  { title: 'AgeRatingDeclarationResponse' },
)

export const AgeRatingDeclarationUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          alcoholTobaccoOrDrugUseOrReferences: t.Optional(
            t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
              default: undefined,
            }),
          ),
          contests: t.Optional(
            t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
              default: undefined,
            }),
          ),
          gambling: t.Optional(t.Boolean()),
          gamblingAndContests: t.Optional(t.Boolean({ deprecated: true })),
          gamblingSimulated: t.Optional(
            t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
              default: undefined,
            }),
          ),
          horrorOrFearThemes: t.Optional(
            t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
              default: undefined,
            }),
          ),
          kidsAgeBand: t.Optional(KidsAgeBandSchema),
          matureOrSuggestiveThemes: t.Optional(
            t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
              default: undefined,
            }),
          ),
          medicalOrTreatmentInformation: t.Optional(
            t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
              default: undefined,
            }),
          ),
          profanityOrCrudeHumor: t.Optional(
            t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
              default: undefined,
            }),
          ),
          seventeenPlus: t.Optional(t.Boolean()),
          sexualContentGraphicAndNudity: t.Optional(
            t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
              default: undefined,
            }),
          ),
          sexualContentOrNudity: t.Optional(
            t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
              default: undefined,
            }),
          ),
          unrestrictedWebAccess: t.Optional(t.Boolean()),
          violenceCartoonOrFantasy: t.Optional(
            t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
              default: undefined,
            }),
          ),
          violenceRealistic: t.Optional(
            t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
              default: undefined,
            }),
          ),
          violenceRealisticProlongedGraphicOrSadistic: t.Optional(
            t.UnionEnum(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE'], {
              default: undefined,
            }),
          ),
        }),
      ),
      id: t.String(),
      type: t.Literal('ageRatingDeclarations'),
    }),
  },
  { title: 'AgeRatingDeclarationUpdateRequest' },
)

export const PagingInformationSchema = t.Object({
  paging: t.Object({
    limit: t.Integer({ maximum: 9007199254740991 }),
    total: t.Integer({ maximum: 9007199254740991 }),
  }),
})

export const AppSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        availableInNewTerritories: t.Optional(t.Boolean()),
        bundleId: t.Optional(t.String()),
        contentRightsDeclaration: t.Optional(
          t.UnionEnum(['DOES_NOT_USE_THIRD_PARTY_CONTENT', 'USES_THIRD_PARTY_CONTENT'], {
            default: undefined,
          }),
        ),
        isOrEverWasMadeForKids: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        primaryLocale: t.Optional(t.String()),
        sku: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        appInfos: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('appInfos') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        appStoreVersions: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('appStoreVersions') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        availableTerritories: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('territories') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        betaAppLocalizations: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('betaAppLocalizations') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        betaAppReviewDetail: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('betaAppReviewDetails') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        betaGroups: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('betaGroups') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        betaLicenseAgreement: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({ id: t.String(), type: t.Literal('betaLicenseAgreements') }),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        builds: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('builds') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        endUserLicenseAgreement: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({ id: t.String(), type: t.Literal('endUserLicenseAgreements') }),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        gameCenterEnabledVersions: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('gameCenterEnabledVersions') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        inAppPurchases: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('inAppPurchases') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        preOrder: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appPreOrders') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        preReleaseVersions: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('preReleaseVersions') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        prices: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('appPrices') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: t.Literal('apps'),
  },
  { title: 'App' },
)

export const AppBetaTestersLinkagesRequestSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('betaTesters') })),
})

export const PlatformSchema = t.UnionEnum(['IOS', 'MAC_OS', 'TV_OS'], { default: undefined })

export const AppCategorySchema = t.Object(
  {
    attributes: t.Optional(t.Object({ platforms: t.Optional(t.Array(PlatformSchema)) })),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        parent: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appCategories') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        subcategories: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('appCategories') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: t.Literal('appCategories'),
  },
  { title: 'AppCategory' },
)

export const PagedDocumentLinksSchema = t.Object({
  first: t.Optional(t.String({ format: 'uri-reference' })),
  next: t.Optional(t.String({ format: 'uri-reference' })),
  self: t.String({ format: 'uri-reference' }),
})

export const AppCategoriesResponseSchema = t.Object(
  {
    data: t.Array(AppCategorySchema),
    included: t.Optional(t.Array(t.Union([AppCategorySchema, AppCategorySchema]))),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppCategoriesResponse' },
)

export const AppCategoryResponseSchema = t.Object(
  {
    data: AppCategorySchema,
    included: t.Optional(t.Array(t.Union([AppCategorySchema, AppCategorySchema]))),
    links: DocumentLinksSchema,
  },
  { title: 'AppCategoryResponse' },
)

export const AppEncryptionDeclarationStateSchema = t.UnionEnum(
  ['IN_REVIEW', 'APPROVED', 'REJECTED', 'INVALID', 'EXPIRED'],
  { default: undefined },
)

export const AppEncryptionDeclarationSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        appEncryptionDeclarationState: t.Optional(AppEncryptionDeclarationStateSchema),
        availableOnFrenchStore: t.Optional(t.Boolean()),
        codeValue: t.Optional(t.String()),
        containsProprietaryCryptography: t.Optional(t.Boolean()),
        containsThirdPartyCryptography: t.Optional(t.Boolean()),
        documentName: t.Optional(t.String()),
        documentType: t.Optional(t.String()),
        documentUrl: t.Optional(t.String()),
        exempt: t.Optional(t.Boolean()),
        platform: t.Optional(PlatformSchema),
        uploadedDate: t.Optional(t.Date()),
        usesEncryption: t.Optional(t.Boolean()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        app: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('apps') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appEncryptionDeclarations'),
  },
  { title: 'AppEncryptionDeclaration' },
)

export const AppEncryptionDeclarationBuildsLinkagesRequestSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('builds') })),
})

export const AppEncryptionDeclarationResponseSchema = t.Object(
  {
    data: AppEncryptionDeclarationSchema,
    included: t.Optional(t.Array(AppSchema)),
    links: DocumentLinksSchema,
  },
  { title: 'AppEncryptionDeclarationResponse' },
)

export const AppEncryptionDeclarationsResponseSchema = t.Object(
  {
    data: t.Array(AppEncryptionDeclarationSchema),
    included: t.Optional(t.Array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppEncryptionDeclarationsResponse' },
)

export const AppStoreAgeRatingSchema = t.UnionEnum(
  ['FOUR_PLUS', 'NINE_PLUS', 'TWELVE_PLUS', 'SEVENTEEN_PLUS'],
  { default: undefined },
)

export const AppStoreVersionStateSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const BrazilAgeRatingSchema = t.UnionEnum(
  ['L', 'TEN', 'TWELVE', 'FOURTEEN', 'SIXTEEN', 'EIGHTEEN'],
  { default: undefined },
)

export const AppInfoSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        appStoreAgeRating: t.Optional(AppStoreAgeRatingSchema),
        appStoreState: t.Optional(AppStoreVersionStateSchema),
        brazilAgeRating: t.Optional(BrazilAgeRatingSchema),
        kidsAgeBand: t.Optional(KidsAgeBandSchema),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        ageRatingDeclaration: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({ id: t.String(), type: t.Literal('ageRatingDeclarations') }),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        app: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('apps') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        appInfoLocalizations: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('appInfoLocalizations') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        primaryCategory: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appCategories') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        primarySubcategoryOne: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appCategories') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        primarySubcategoryTwo: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appCategories') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        secondaryCategory: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appCategories') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        secondarySubcategoryOne: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appCategories') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        secondarySubcategoryTwo: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appCategories') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appInfos'),
  },
  { title: 'AppInfo' },
)

export const AppInfoLocalizationSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        locale: t.Optional(t.String()),
        name: t.Optional(t.String()),
        privacyPolicyText: t.Optional(t.String()),
        privacyPolicyUrl: t.Optional(t.String()),
        subtitle: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        appInfo: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appInfos') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appInfoLocalizations'),
  },
  { title: 'AppInfoLocalization' },
)

export const AppInfoLocalizationCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        locale: t.String(),
        name: t.Optional(t.String()),
        privacyPolicyText: t.Optional(t.String()),
        privacyPolicyUrl: t.Optional(t.String()),
        subtitle: t.Optional(t.String()),
      }),
      relationships: t.Object({
        appInfo: t.Object({ data: t.Object({ id: t.String(), type: t.Literal('appInfos') }) }),
      }),
      type: t.Literal('appInfoLocalizations'),
    }),
  },
  { title: 'AppInfoLocalizationCreateRequest' },
)

export const AppInfoLocalizationResponseSchema = t.Object(
  { data: AppInfoLocalizationSchema, links: DocumentLinksSchema },
  { title: 'AppInfoLocalizationResponse' },
)

export const AppInfoLocalizationUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          name: t.Optional(t.String()),
          privacyPolicyText: t.Optional(t.String()),
          privacyPolicyUrl: t.Optional(t.String()),
          subtitle: t.Optional(t.String()),
        }),
      ),
      id: t.String(),
      type: t.Literal('appInfoLocalizations'),
    }),
  },
  { title: 'AppInfoLocalizationUpdateRequest' },
)

export const AppInfoLocalizationsResponseSchema = t.Object(
  {
    data: t.Array(AppInfoLocalizationSchema),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppInfoLocalizationsResponse' },
)

export const AppInfoResponseSchema = t.Object(
  {
    data: AppInfoSchema,
    included: t.Optional(
      t.Array(
        t.Union([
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
  },
  { title: 'AppInfoResponse' },
)

export const AppInfoUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      id: t.String(),
      relationships: t.Optional(
        t.Object({
          primaryCategory: t.Optional(
            t.Object({
              data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appCategories') })),
            }),
          ),
          primarySubcategoryOne: t.Optional(
            t.Object({
              data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appCategories') })),
            }),
          ),
          primarySubcategoryTwo: t.Optional(
            t.Object({
              data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appCategories') })),
            }),
          ),
          secondaryCategory: t.Optional(
            t.Object({
              data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appCategories') })),
            }),
          ),
          secondarySubcategoryOne: t.Optional(
            t.Object({
              data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appCategories') })),
            }),
          ),
          secondarySubcategoryTwo: t.Optional(
            t.Object({
              data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appCategories') })),
            }),
          ),
        }),
      ),
      type: t.Literal('appInfos'),
    }),
  },
  { title: 'AppInfoUpdateRequest' },
)

export const AppInfosResponseSchema = t.Object(
  {
    data: t.Array(AppInfoSchema),
    included: t.Optional(
      t.Array(
        t.Union([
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
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppInfosResponse' },
)

export const AppMediaStateErrorSchema = t.Object({
  code: t.Optional(t.String()),
  description: t.Optional(t.String()),
})

export const AppMediaAssetStateSchema = t.Object({
  errors: t.Optional(t.Array(AppMediaStateErrorSchema)),
  state: t.Optional(
    t.UnionEnum(['AWAITING_UPLOAD', 'UPLOAD_COMPLETE', 'COMPLETE', 'FAILED'], {
      default: undefined,
    }),
  ),
  warnings: t.Optional(t.Array(AppMediaStateErrorSchema)),
})

export const AppPreOrderSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        appReleaseDate: t.Optional(t.Date()),
        preOrderAvailableDate: t.Optional(t.Date()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        app: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('apps') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appPreOrders'),
  },
  { title: 'AppPreOrder' },
)

export const AppPreOrderCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(t.Object({ appReleaseDate: t.Optional(t.Date()) })),
      relationships: t.Object({
        app: t.Object({ data: t.Object({ id: t.String(), type: t.Literal('apps') }) }),
      }),
      type: t.Literal('appPreOrders'),
    }),
  },
  { title: 'AppPreOrderCreateRequest' },
)

export const AppPreOrderResponseSchema = t.Object(
  { data: AppPreOrderSchema, links: DocumentLinksSchema },
  { title: 'AppPreOrderResponse' },
)

export const AppPreOrderUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(t.Object({ appReleaseDate: t.Optional(t.Date()) })),
      id: t.String(),
      type: t.Literal('appPreOrders'),
    }),
  },
  { title: 'AppPreOrderUpdateRequest' },
)

export const ImageAssetSchema = t.Object({
  height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  templateUrl: t.Optional(t.String()),
  width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const UploadOperationHeaderSchema = t.Object({
  name: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const UploadOperationSchema = t.Object({
  length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  method: t.Optional(t.String()),
  offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  requestHeaders: t.Optional(t.Array(UploadOperationHeaderSchema)),
  url: t.Optional(t.String()),
})

export const AppPreviewSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        assetDeliveryState: t.Optional(AppMediaAssetStateSchema),
        fileName: t.Optional(t.String()),
        fileSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        mimeType: t.Optional(t.String()),
        previewFrameTimeCode: t.Optional(t.String()),
        previewImage: t.Optional(ImageAssetSchema),
        sourceFileChecksum: t.Optional(t.String()),
        uploadOperations: t.Optional(t.Array(UploadOperationSchema)),
        videoUrl: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        appPreviewSet: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appPreviewSets') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appPreviews'),
  },
  { title: 'AppPreview' },
)

export const AppPreviewCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        fileName: t.String(),
        fileSize: t.Integer({ maximum: 9007199254740991 }),
        mimeType: t.Optional(t.String()),
        previewFrameTimeCode: t.Optional(t.String()),
      }),
      relationships: t.Object({
        appPreviewSet: t.Object({
          data: t.Object({ id: t.String(), type: t.Literal('appPreviewSets') }),
        }),
      }),
      type: t.Literal('appPreviews'),
    }),
  },
  { title: 'AppPreviewCreateRequest' },
)

export const AppPreviewResponseSchema = t.Object(
  { data: AppPreviewSchema, links: DocumentLinksSchema },
  { title: 'AppPreviewResponse' },
)

export const PreviewTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const AppPreviewSetSchema = t.Object(
  {
    attributes: t.Optional(t.Object({ previewType: t.Optional(PreviewTypeSchema) })),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        appPreviews: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('appPreviews') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        appStoreVersionLocalization: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({ id: t.String(), type: t.Literal('appStoreVersionLocalizations') }),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appPreviewSets'),
  },
  { title: 'AppPreviewSet' },
)

export const AppPreviewSetAppPreviewsLinkagesRequestSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('appPreviews') })),
})

export const AppPreviewSetAppPreviewsLinkagesResponseSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('appPreviews') })),
  links: PagedDocumentLinksSchema,
  meta: t.Optional(PagingInformationSchema),
})

export const AppPreviewSetCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({ previewType: PreviewTypeSchema }),
      relationships: t.Object({
        appStoreVersionLocalization: t.Object({
          data: t.Object({ id: t.String(), type: t.Literal('appStoreVersionLocalizations') }),
        }),
      }),
      type: t.Literal('appPreviewSets'),
    }),
  },
  { title: 'AppPreviewSetCreateRequest' },
)

export const AppPreviewSetResponseSchema = t.Object(
  {
    data: AppPreviewSetSchema,
    included: t.Optional(t.Array(AppPreviewSchema)),
    links: DocumentLinksSchema,
  },
  { title: 'AppPreviewSetResponse' },
)

export const AppPreviewSetsResponseSchema = t.Object(
  {
    data: t.Array(AppPreviewSetSchema),
    included: t.Optional(t.Array(AppPreviewSchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppPreviewSetsResponse' },
)

export const AppPreviewUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          previewFrameTimeCode: t.Optional(t.String()),
          sourceFileChecksum: t.Optional(t.String()),
          uploaded: t.Optional(t.Boolean()),
        }),
      ),
      id: t.String(),
      type: t.Literal('appPreviews'),
    }),
  },
  { title: 'AppPreviewUpdateRequest' },
)

export const AppPreviewsResponseSchema = t.Object(
  {
    data: t.Array(AppPreviewSchema),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppPreviewsResponse' },
)

export const AppPriceSchema = t.Object(
  {
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        app: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('apps') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        priceTier: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appPriceTiers') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appPrices'),
  },
  { title: 'AppPrice' },
)

export const AppPricePointSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({ customerPrice: t.Optional(t.String()), proceeds: t.Optional(t.String()) }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        priceTier: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appPriceTiers') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        territory: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('territories') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appPricePoints'),
  },
  { title: 'AppPricePoint' },
)

export const TerritorySchema = t.Object(
  {
    attributes: t.Optional(t.Object({ currency: t.Optional(t.String()) })),
    id: t.String(),
    links: ResourceLinksSchema,
    type: t.Literal('territories'),
  },
  { title: 'Territory' },
)

export const AppPricePointResponseSchema = t.Object(
  {
    data: AppPricePointSchema,
    included: t.Optional(t.Array(TerritorySchema)),
    links: DocumentLinksSchema,
  },
  { title: 'AppPricePointResponse' },
)

export const AppPricePointsResponseSchema = t.Object(
  {
    data: t.Array(AppPricePointSchema),
    included: t.Optional(t.Array(TerritorySchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppPricePointsResponse' },
)

export const AppPriceResponseSchema = t.Object(
  { data: AppPriceSchema, links: DocumentLinksSchema },
  { title: 'AppPriceResponse' },
)

export const AppPriceTierSchema = t.Object(
  {
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        pricePoints: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('appPricePoints') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: t.Literal('appPriceTiers'),
  },
  { title: 'AppPriceTier' },
)

export const AppPriceTierResponseSchema = t.Object(
  {
    data: AppPriceTierSchema,
    included: t.Optional(t.Array(AppPricePointSchema)),
    links: DocumentLinksSchema,
  },
  { title: 'AppPriceTierResponse' },
)

export const AppPriceTiersResponseSchema = t.Object(
  {
    data: t.Array(AppPriceTierSchema),
    included: t.Optional(t.Array(AppPricePointSchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppPriceTiersResponse' },
)

export const AppPricesResponseSchema = t.Object(
  {
    data: t.Array(AppPriceSchema),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppPricesResponse' },
)

export const BetaGroupSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        createdDate: t.Optional(t.Date()),
        feedbackEnabled: t.Optional(t.Boolean()),
        isInternalGroup: t.Optional(t.Boolean()),
        name: t.Optional(t.String()),
        publicLink: t.Optional(t.String()),
        publicLinkEnabled: t.Optional(t.Boolean()),
        publicLinkId: t.Optional(t.String()),
        publicLinkLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        publicLinkLimitEnabled: t.Optional(t.Boolean()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        app: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('apps') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        betaTesters: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('betaTesters') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        builds: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('builds') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: t.Literal('betaGroups'),
  },
  { title: 'BetaGroup' },
)

export const AppStoreVersionSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        appStoreState: t.Optional(AppStoreVersionStateSchema),
        copyright: t.Optional(t.String()),
        createdDate: t.Optional(t.Date()),
        downloadable: t.Optional(t.Boolean()),
        earliestReleaseDate: t.Optional(t.Date()),
        platform: t.Optional(PlatformSchema),
        releaseType: t.Optional(
          t.UnionEnum(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED'], { default: undefined }),
        ),
        usesIdfa: t.Optional(t.Boolean()),
        versionString: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        ageRatingDeclaration: t.Optional(
          t.Object(
            {
              data: t.Optional(
                t.Object({ id: t.String(), type: t.Literal('ageRatingDeclarations') }),
              ),
              links: t.Optional(
                t.Object({
                  related: t.Optional(t.String({ format: 'uri-reference' })),
                  self: t.Optional(t.String({ format: 'uri-reference' })),
                }),
              ),
            },
            { deprecated: true },
          ),
        ),
        app: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('apps') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        appStoreReviewDetail: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({ id: t.String(), type: t.Literal('appStoreReviewDetails') }),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        appStoreVersionLocalizations: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(
                t.Object({ id: t.String(), type: t.Literal('appStoreVersionLocalizations') }),
              ),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        appStoreVersionPhasedRelease: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({ id: t.String(), type: t.Literal('appStoreVersionPhasedReleases') }),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        appStoreVersionSubmission: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({ id: t.String(), type: t.Literal('appStoreVersionSubmissions') }),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        build: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('builds') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        idfaDeclaration: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('idfaDeclarations') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        routingAppCoverage: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('routingAppCoverages') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appStoreVersions'),
  },
  { title: 'AppStoreVersion' },
)

export const PrereleaseVersionSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({ platform: t.Optional(PlatformSchema), version: t.Optional(t.String()) }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        app: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('apps') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        builds: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('builds') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: t.Literal('preReleaseVersions'),
  },
  { title: 'PrereleaseVersion' },
)

export const BetaAppLocalizationSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        description: t.Optional(t.String()),
        feedbackEmail: t.Optional(t.String()),
        locale: t.Optional(t.String()),
        marketingUrl: t.Optional(t.String()),
        privacyPolicyUrl: t.Optional(t.String()),
        tvOsPrivacyPolicy: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        app: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('apps') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('betaAppLocalizations'),
  },
  { title: 'BetaAppLocalization' },
)

export const BuildSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        expirationDate: t.Optional(t.Date()),
        expired: t.Optional(t.Boolean()),
        iconAssetToken: t.Optional(ImageAssetSchema),
        minOsVersion: t.Optional(t.String()),
        processingState: t.Optional(
          t.UnionEnum(['PROCESSING', 'FAILED', 'INVALID', 'VALID'], { default: undefined }),
        ),
        uploadedDate: t.Optional(t.Date()),
        usesNonExemptEncryption: t.Optional(t.Boolean()),
        version: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        app: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('apps') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        appEncryptionDeclaration: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({ id: t.String(), type: t.Literal('appEncryptionDeclarations') }),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        appStoreVersion: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appStoreVersions') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        betaAppReviewSubmission: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({ id: t.String(), type: t.Literal('betaAppReviewSubmissions') }),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        betaBuildLocalizations: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('betaBuildLocalizations') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        buildBetaDetail: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('buildBetaDetails') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        icons: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('buildIcons') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        individualTesters: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('betaTesters') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        preReleaseVersion: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('preReleaseVersions') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('builds'),
  },
  { title: 'Build' },
)

export const BetaLicenseAgreementSchema = t.Object(
  {
    attributes: t.Optional(t.Object({ agreementText: t.Optional(t.String()) })),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        app: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('apps') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('betaLicenseAgreements'),
  },
  { title: 'BetaLicenseAgreement' },
)

export const BetaAppReviewDetailSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        contactEmail: t.Optional(t.String()),
        contactFirstName: t.Optional(t.String()),
        contactLastName: t.Optional(t.String()),
        contactPhone: t.Optional(t.String()),
        demoAccountName: t.Optional(t.String()),
        demoAccountPassword: t.Optional(t.String()),
        demoAccountRequired: t.Optional(t.Boolean()),
        notes: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        app: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('apps') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('betaAppReviewDetails'),
  },
  { title: 'BetaAppReviewDetail' },
)

export const EndUserLicenseAgreementSchema = t.Object(
  {
    attributes: t.Optional(t.Object({ agreementText: t.Optional(t.String()) })),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        app: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('apps') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        territories: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('territories') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: t.Literal('endUserLicenseAgreements'),
  },
  { title: 'EndUserLicenseAgreement' },
)

export const InAppPurchaseSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        inAppPurchaseType: t.Optional(
          t.UnionEnum(
            [
              'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
              'NON_CONSUMABLE',
              'CONSUMABLE',
              'NON_RENEWING_SUBSCRIPTION',
              'FREE_SUBSCRIPTION',
            ],
            { default: undefined },
          ),
        ),
        productId: t.Optional(t.String()),
        referenceName: t.Optional(t.String()),
        state: t.Optional(
          t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
        ),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        apps: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('apps') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: t.Literal('inAppPurchases'),
  },
  { title: 'InAppPurchase' },
)

export const GameCenterEnabledVersionSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        iconAsset: t.Optional(ImageAssetSchema),
        platform: t.Optional(PlatformSchema),
        versionString: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        app: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('apps') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        compatibleVersions: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('gameCenterEnabledVersions') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: t.Literal('gameCenterEnabledVersions'),
  },
  { title: 'GameCenterEnabledVersion' },
)

export const PerfPowerMetricSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        deviceType: t.Optional(t.String()),
        metricType: t.Optional(
          t.UnionEnum(['DISK', 'HANG', 'BATTERY', 'LAUNCH', 'MEMORY', 'ANIMATION', 'TERMINATION'], {
            default: undefined,
          }),
        ),
        platform: t.Optional(t.Literal('IOS')),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    type: t.Literal('perfPowerMetrics'),
  },
  { title: 'PerfPowerMetric' },
)

export const AppResponseSchema = t.Object(
  {
    data: AppSchema,
    included: t.Optional(
      t.Array(
        t.Union([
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
  },
  { title: 'AppResponse' },
)

export const AppScreenshotSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        assetDeliveryState: t.Optional(AppMediaAssetStateSchema),
        assetToken: t.Optional(t.String()),
        assetType: t.Optional(t.String()),
        fileName: t.Optional(t.String()),
        fileSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        imageAsset: t.Optional(ImageAssetSchema),
        sourceFileChecksum: t.Optional(t.String()),
        uploadOperations: t.Optional(t.Array(UploadOperationSchema)),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        appScreenshotSet: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appScreenshotSets') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appScreenshots'),
  },
  { title: 'AppScreenshot' },
)

export const AppScreenshotCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        fileName: t.String(),
        fileSize: t.Integer({ maximum: 9007199254740991 }),
      }),
      relationships: t.Object({
        appScreenshotSet: t.Object({
          data: t.Object({ id: t.String(), type: t.Literal('appScreenshotSets') }),
        }),
      }),
      type: t.Literal('appScreenshots'),
    }),
  },
  { title: 'AppScreenshotCreateRequest' },
)

export const AppScreenshotResponseSchema = t.Object(
  { data: AppScreenshotSchema, links: DocumentLinksSchema },
  { title: 'AppScreenshotResponse' },
)

export const ScreenshotDisplayTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const AppScreenshotSetSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({ screenshotDisplayType: t.Optional(ScreenshotDisplayTypeSchema) }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        appScreenshots: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('appScreenshots') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        appStoreVersionLocalization: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({ id: t.String(), type: t.Literal('appStoreVersionLocalizations') }),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appScreenshotSets'),
  },
  { title: 'AppScreenshotSet' },
)

export const AppScreenshotSetAppScreenshotsLinkagesRequestSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('appScreenshots') })),
})

export const AppScreenshotSetAppScreenshotsLinkagesResponseSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('appScreenshots') })),
  links: PagedDocumentLinksSchema,
  meta: t.Optional(PagingInformationSchema),
})

export const AppScreenshotSetCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({ screenshotDisplayType: ScreenshotDisplayTypeSchema }),
      relationships: t.Object({
        appStoreVersionLocalization: t.Object({
          data: t.Object({ id: t.String(), type: t.Literal('appStoreVersionLocalizations') }),
        }),
      }),
      type: t.Literal('appScreenshotSets'),
    }),
  },
  { title: 'AppScreenshotSetCreateRequest' },
)

export const AppScreenshotSetResponseSchema = t.Object(
  {
    data: AppScreenshotSetSchema,
    included: t.Optional(t.Array(AppScreenshotSchema)),
    links: DocumentLinksSchema,
  },
  { title: 'AppScreenshotSetResponse' },
)

export const AppScreenshotSetsResponseSchema = t.Object(
  {
    data: t.Array(AppScreenshotSetSchema),
    included: t.Optional(t.Array(AppScreenshotSchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppScreenshotSetsResponse' },
)

export const AppScreenshotUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({ sourceFileChecksum: t.Optional(t.String()), uploaded: t.Optional(t.Boolean()) }),
      ),
      id: t.String(),
      type: t.Literal('appScreenshots'),
    }),
  },
  { title: 'AppScreenshotUpdateRequest' },
)

export const AppScreenshotsResponseSchema = t.Object(
  {
    data: t.Array(AppScreenshotSchema),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppScreenshotsResponse' },
)

export const AppStoreReviewAttachmentSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        assetDeliveryState: t.Optional(AppMediaAssetStateSchema),
        fileName: t.Optional(t.String()),
        fileSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        sourceFileChecksum: t.Optional(t.String()),
        uploadOperations: t.Optional(t.Array(UploadOperationSchema)),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        appStoreReviewDetail: t.Optional(
          t.Object({
            data: t.Optional(
              t.Object({ id: t.String(), type: t.Literal('appStoreReviewDetails') }),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appStoreReviewAttachments'),
  },
  { title: 'AppStoreReviewAttachment' },
)

export const AppStoreReviewAttachmentCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        fileName: t.String(),
        fileSize: t.Integer({ maximum: 9007199254740991 }),
      }),
      relationships: t.Object({
        appStoreReviewDetail: t.Object({
          data: t.Object({ id: t.String(), type: t.Literal('appStoreReviewDetails') }),
        }),
      }),
      type: t.Literal('appStoreReviewAttachments'),
    }),
  },
  { title: 'AppStoreReviewAttachmentCreateRequest' },
)

export const AppStoreReviewAttachmentResponseSchema = t.Object(
  { data: AppStoreReviewAttachmentSchema, links: DocumentLinksSchema },
  { title: 'AppStoreReviewAttachmentResponse' },
)

export const AppStoreReviewAttachmentUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({ sourceFileChecksum: t.Optional(t.String()), uploaded: t.Optional(t.Boolean()) }),
      ),
      id: t.String(),
      type: t.Literal('appStoreReviewAttachments'),
    }),
  },
  { title: 'AppStoreReviewAttachmentUpdateRequest' },
)

export const AppStoreReviewAttachmentsResponseSchema = t.Object(
  {
    data: t.Array(AppStoreReviewAttachmentSchema),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppStoreReviewAttachmentsResponse' },
)

export const AppStoreReviewDetailSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        contactEmail: t.Optional(t.String()),
        contactFirstName: t.Optional(t.String()),
        contactLastName: t.Optional(t.String()),
        contactPhone: t.Optional(t.String()),
        demoAccountName: t.Optional(t.String()),
        demoAccountPassword: t.Optional(t.String()),
        demoAccountRequired: t.Optional(t.Boolean()),
        notes: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        appStoreReviewAttachments: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('appStoreReviewAttachments') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        appStoreVersion: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appStoreVersions') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appStoreReviewDetails'),
  },
  { title: 'AppStoreReviewDetail' },
)

export const AppStoreReviewDetailCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          contactEmail: t.Optional(t.String()),
          contactFirstName: t.Optional(t.String()),
          contactLastName: t.Optional(t.String()),
          contactPhone: t.Optional(t.String()),
          demoAccountName: t.Optional(t.String()),
          demoAccountPassword: t.Optional(t.String()),
          demoAccountRequired: t.Optional(t.Boolean()),
          notes: t.Optional(t.String()),
        }),
      ),
      relationships: t.Object({
        appStoreVersion: t.Object({
          data: t.Object({ id: t.String(), type: t.Literal('appStoreVersions') }),
        }),
      }),
      type: t.Literal('appStoreReviewDetails'),
    }),
  },
  { title: 'AppStoreReviewDetailCreateRequest' },
)

export const AppStoreReviewDetailResponseSchema = t.Object(
  {
    data: AppStoreReviewDetailSchema,
    included: t.Optional(t.Array(AppStoreReviewAttachmentSchema)),
    links: DocumentLinksSchema,
  },
  { title: 'AppStoreReviewDetailResponse' },
)

export const AppStoreReviewDetailUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          contactEmail: t.Optional(t.String()),
          contactFirstName: t.Optional(t.String()),
          contactLastName: t.Optional(t.String()),
          contactPhone: t.Optional(t.String()),
          demoAccountName: t.Optional(t.String()),
          demoAccountPassword: t.Optional(t.String()),
          demoAccountRequired: t.Optional(t.Boolean()),
          notes: t.Optional(t.String()),
        }),
      ),
      id: t.String(),
      type: t.Literal('appStoreReviewDetails'),
    }),
  },
  { title: 'AppStoreReviewDetailUpdateRequest' },
)

export const AppStoreVersionBuildLinkageRequestSchema = t.Object({
  data: t.Object({ id: t.String(), type: t.Literal('builds') }),
})

export const AppStoreVersionBuildLinkageResponseSchema = t.Object({
  data: t.Object({ id: t.String(), type: t.Literal('builds') }),
  links: DocumentLinksSchema,
})

export const AppStoreVersionCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        copyright: t.Optional(t.String()),
        earliestReleaseDate: t.Optional(t.Date()),
        platform: PlatformSchema,
        releaseType: t.Optional(
          t.UnionEnum(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED'], { default: undefined }),
        ),
        usesIdfa: t.Optional(t.Boolean()),
        versionString: t.String(),
      }),
      relationships: t.Object({
        app: t.Object({ data: t.Object({ id: t.String(), type: t.Literal('apps') }) }),
        build: t.Optional(
          t.Object({ data: t.Optional(t.Object({ id: t.String(), type: t.Literal('builds') })) }),
        ),
      }),
      type: t.Literal('appStoreVersions'),
    }),
  },
  { title: 'AppStoreVersionCreateRequest' },
)

export const AppStoreVersionLocalizationSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        description: t.Optional(t.String()),
        keywords: t.Optional(t.String()),
        locale: t.Optional(t.String()),
        marketingUrl: t.Optional(t.String({ format: 'uri' })),
        promotionalText: t.Optional(t.String()),
        supportUrl: t.Optional(t.String({ format: 'uri' })),
        whatsNew: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        appPreviewSets: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('appPreviewSets') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        appScreenshotSets: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('appScreenshotSets') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        appStoreVersion: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appStoreVersions') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appStoreVersionLocalizations'),
  },
  { title: 'AppStoreVersionLocalization' },
)

export const AppStoreVersionLocalizationCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        description: t.Optional(t.String()),
        keywords: t.Optional(t.String()),
        locale: t.String(),
        marketingUrl: t.Optional(t.String({ format: 'uri' })),
        promotionalText: t.Optional(t.String()),
        supportUrl: t.Optional(t.String({ format: 'uri' })),
        whatsNew: t.Optional(t.String()),
      }),
      relationships: t.Object({
        appStoreVersion: t.Object({
          data: t.Object({ id: t.String(), type: t.Literal('appStoreVersions') }),
        }),
      }),
      type: t.Literal('appStoreVersionLocalizations'),
    }),
  },
  { title: 'AppStoreVersionLocalizationCreateRequest' },
)

export const AppStoreVersionLocalizationResponseSchema = t.Object(
  {
    data: AppStoreVersionLocalizationSchema,
    included: t.Optional(t.Array(t.Union([AppScreenshotSetSchema, AppPreviewSetSchema]))),
    links: DocumentLinksSchema,
  },
  { title: 'AppStoreVersionLocalizationResponse' },
)

export const AppStoreVersionLocalizationUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          description: t.Optional(t.String()),
          keywords: t.Optional(t.String()),
          marketingUrl: t.Optional(t.String({ format: 'uri' })),
          promotionalText: t.Optional(t.String()),
          supportUrl: t.Optional(t.String({ format: 'uri' })),
          whatsNew: t.Optional(t.String()),
        }),
      ),
      id: t.String(),
      type: t.Literal('appStoreVersionLocalizations'),
    }),
  },
  { title: 'AppStoreVersionLocalizationUpdateRequest' },
)

export const AppStoreVersionLocalizationsResponseSchema = t.Object(
  {
    data: t.Array(AppStoreVersionLocalizationSchema),
    included: t.Optional(t.Array(t.Union([AppScreenshotSetSchema, AppPreviewSetSchema]))),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppStoreVersionLocalizationsResponse' },
)

export const PhasedReleaseStateSchema = t.UnionEnum(['INACTIVE', 'ACTIVE', 'PAUSED', 'COMPLETE'], {
  default: undefined,
})

export const AppStoreVersionPhasedReleaseSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        currentDayNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        phasedReleaseState: t.Optional(PhasedReleaseStateSchema),
        startDate: t.Optional(t.Date()),
        totalPauseDuration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    type: t.Literal('appStoreVersionPhasedReleases'),
  },
  { title: 'AppStoreVersionPhasedRelease' },
)

export const AppStoreVersionPhasedReleaseCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({ phasedReleaseState: t.Optional(PhasedReleaseStateSchema) }),
      ),
      relationships: t.Object({
        appStoreVersion: t.Object({
          data: t.Object({ id: t.String(), type: t.Literal('appStoreVersions') }),
        }),
      }),
      type: t.Literal('appStoreVersionPhasedReleases'),
    }),
  },
  { title: 'AppStoreVersionPhasedReleaseCreateRequest' },
)

export const AppStoreVersionPhasedReleaseResponseSchema = t.Object(
  { data: AppStoreVersionPhasedReleaseSchema, links: DocumentLinksSchema },
  { title: 'AppStoreVersionPhasedReleaseResponse' },
)

export const AppStoreVersionPhasedReleaseUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({ phasedReleaseState: t.Optional(PhasedReleaseStateSchema) }),
      ),
      id: t.String(),
      type: t.Literal('appStoreVersionPhasedReleases'),
    }),
  },
  { title: 'AppStoreVersionPhasedReleaseUpdateRequest' },
)

export const RoutingAppCoverageSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        assetDeliveryState: t.Optional(AppMediaAssetStateSchema),
        fileName: t.Optional(t.String()),
        fileSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        sourceFileChecksum: t.Optional(t.String()),
        uploadOperations: t.Optional(t.Array(UploadOperationSchema)),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        appStoreVersion: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appStoreVersions') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('routingAppCoverages'),
  },
  { title: 'RoutingAppCoverage' },
)

export const AppStoreVersionSubmissionSchema = t.Object(
  {
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        appStoreVersion: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appStoreVersions') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('appStoreVersionSubmissions'),
  },
  { title: 'AppStoreVersionSubmission' },
)

export const IdfaDeclarationSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        attributesActionWithPreviousAd: t.Optional(t.Boolean()),
        attributesAppInstallationToPreviousAd: t.Optional(t.Boolean()),
        honorsLimitedAdTracking: t.Optional(t.Boolean()),
        servesAds: t.Optional(t.Boolean()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        appStoreVersion: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('appStoreVersions') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('idfaDeclarations'),
  },
  { title: 'IdfaDeclaration' },
)

export const AppStoreVersionResponseSchema = t.Object(
  {
    data: AppStoreVersionSchema,
    included: t.Optional(
      t.Array(
        t.Union([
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
  },
  { title: 'AppStoreVersionResponse' },
)

export const AppStoreVersionSubmissionCreateRequestSchema = t.Object(
  {
    data: t.Object({
      relationships: t.Object({
        appStoreVersion: t.Object({
          data: t.Object({ id: t.String(), type: t.Literal('appStoreVersions') }),
        }),
      }),
      type: t.Literal('appStoreVersionSubmissions'),
    }),
  },
  { title: 'AppStoreVersionSubmissionCreateRequest' },
)

export const AppStoreVersionSubmissionResponseSchema = t.Object(
  { data: AppStoreVersionSubmissionSchema, links: DocumentLinksSchema },
  { title: 'AppStoreVersionSubmissionResponse' },
)

export const AppStoreVersionUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          copyright: t.Optional(t.String()),
          downloadable: t.Optional(t.Boolean()),
          earliestReleaseDate: t.Optional(t.Date()),
          releaseType: t.Optional(
            t.UnionEnum(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED'], { default: undefined }),
          ),
          usesIdfa: t.Optional(t.Boolean()),
          versionString: t.Optional(t.String()),
        }),
      ),
      id: t.String(),
      relationships: t.Optional(
        t.Object({
          build: t.Optional(
            t.Object({ data: t.Optional(t.Object({ id: t.String(), type: t.Literal('builds') })) }),
          ),
        }),
      ),
      type: t.Literal('appStoreVersions'),
    }),
  },
  { title: 'AppStoreVersionUpdateRequest' },
)

export const AppStoreVersionsResponseSchema = t.Object(
  {
    data: t.Array(AppStoreVersionSchema),
    included: t.Optional(
      t.Array(
        t.Union([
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
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppStoreVersionsResponse' },
)

export const AppUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          availableInNewTerritories: t.Optional(t.Boolean()),
          bundleId: t.Optional(t.String()),
          contentRightsDeclaration: t.Optional(
            t.UnionEnum(['DOES_NOT_USE_THIRD_PARTY_CONTENT', 'USES_THIRD_PARTY_CONTENT'], {
              default: undefined,
            }),
          ),
          primaryLocale: t.Optional(t.String()),
        }),
      ),
      id: t.String(),
      relationships: t.Optional(
        t.Object({
          availableTerritories: t.Optional(
            t.Object({
              data: t.Optional(
                t.Array(t.Object({ id: t.String(), type: t.Literal('territories') })),
              ),
            }),
          ),
          prices: t.Optional(
            t.Object({
              data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('appPrices') }))),
            }),
          ),
        }),
      ),
      type: t.Literal('apps'),
    }),
  },
  { title: 'AppUpdateRequest' },
)

export const AppsResponseSchema = t.Object(
  {
    data: t.Array(AppSchema),
    included: t.Optional(
      t.Array(
        t.Union([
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
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'AppsResponse' },
)

export const BetaAppLocalizationCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        description: t.Optional(t.String()),
        feedbackEmail: t.Optional(t.String()),
        locale: t.String(),
        marketingUrl: t.Optional(t.String()),
        privacyPolicyUrl: t.Optional(t.String()),
        tvOsPrivacyPolicy: t.Optional(t.String()),
      }),
      relationships: t.Object({
        app: t.Object({ data: t.Object({ id: t.String(), type: t.Literal('apps') }) }),
      }),
      type: t.Literal('betaAppLocalizations'),
    }),
  },
  { title: 'BetaAppLocalizationCreateRequest' },
)

export const BetaAppLocalizationResponseSchema = t.Object(
  {
    data: BetaAppLocalizationSchema,
    included: t.Optional(t.Array(AppSchema)),
    links: DocumentLinksSchema,
  },
  { title: 'BetaAppLocalizationResponse' },
)

export const BetaAppLocalizationUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          description: t.Optional(t.String()),
          feedbackEmail: t.Optional(t.String()),
          marketingUrl: t.Optional(t.String()),
          privacyPolicyUrl: t.Optional(t.String()),
          tvOsPrivacyPolicy: t.Optional(t.String()),
        }),
      ),
      id: t.String(),
      type: t.Literal('betaAppLocalizations'),
    }),
  },
  { title: 'BetaAppLocalizationUpdateRequest' },
)

export const BetaAppLocalizationsResponseSchema = t.Object(
  {
    data: t.Array(BetaAppLocalizationSchema),
    included: t.Optional(t.Array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'BetaAppLocalizationsResponse' },
)

export const BetaAppReviewDetailResponseSchema = t.Object(
  {
    data: BetaAppReviewDetailSchema,
    included: t.Optional(t.Array(AppSchema)),
    links: DocumentLinksSchema,
  },
  { title: 'BetaAppReviewDetailResponse' },
)

export const BetaAppReviewDetailUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          contactEmail: t.Optional(t.String()),
          contactFirstName: t.Optional(t.String()),
          contactLastName: t.Optional(t.String()),
          contactPhone: t.Optional(t.String()),
          demoAccountName: t.Optional(t.String()),
          demoAccountPassword: t.Optional(t.String()),
          demoAccountRequired: t.Optional(t.Boolean()),
          notes: t.Optional(t.String()),
        }),
      ),
      id: t.String(),
      type: t.Literal('betaAppReviewDetails'),
    }),
  },
  { title: 'BetaAppReviewDetailUpdateRequest' },
)

export const BetaAppReviewDetailsResponseSchema = t.Object(
  {
    data: t.Array(BetaAppReviewDetailSchema),
    included: t.Optional(t.Array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'BetaAppReviewDetailsResponse' },
)

export const BetaReviewStateSchema = t.UnionEnum(
  ['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED'],
  { default: undefined },
)

export const BetaAppReviewSubmissionSchema = t.Object(
  {
    attributes: t.Optional(t.Object({ betaReviewState: t.Optional(BetaReviewStateSchema) })),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        build: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('builds') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('betaAppReviewSubmissions'),
  },
  { title: 'BetaAppReviewSubmission' },
)

export const BetaAppReviewSubmissionCreateRequestSchema = t.Object(
  {
    data: t.Object({
      relationships: t.Object({
        build: t.Object({ data: t.Object({ id: t.String(), type: t.Literal('builds') }) }),
      }),
      type: t.Literal('betaAppReviewSubmissions'),
    }),
  },
  { title: 'BetaAppReviewSubmissionCreateRequest' },
)

export const BetaAppReviewSubmissionResponseSchema = t.Object(
  {
    data: BetaAppReviewSubmissionSchema,
    included: t.Optional(t.Array(BuildSchema)),
    links: DocumentLinksSchema,
  },
  { title: 'BetaAppReviewSubmissionResponse' },
)

export const BetaAppReviewSubmissionsResponseSchema = t.Object(
  {
    data: t.Array(BetaAppReviewSubmissionSchema),
    included: t.Optional(t.Array(BuildSchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'BetaAppReviewSubmissionsResponse' },
)

export const BetaBuildLocalizationSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({ locale: t.Optional(t.String()), whatsNew: t.Optional(t.String()) }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        build: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('builds') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('betaBuildLocalizations'),
  },
  { title: 'BetaBuildLocalization' },
)

export const BetaBuildLocalizationCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({ locale: t.String(), whatsNew: t.Optional(t.String()) }),
      relationships: t.Object({
        build: t.Object({ data: t.Object({ id: t.String(), type: t.Literal('builds') }) }),
      }),
      type: t.Literal('betaBuildLocalizations'),
    }),
  },
  { title: 'BetaBuildLocalizationCreateRequest' },
)

export const BetaBuildLocalizationResponseSchema = t.Object(
  {
    data: BetaBuildLocalizationSchema,
    included: t.Optional(t.Array(BuildSchema)),
    links: DocumentLinksSchema,
  },
  { title: 'BetaBuildLocalizationResponse' },
)

export const BetaBuildLocalizationUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(t.Object({ whatsNew: t.Optional(t.String()) })),
      id: t.String(),
      type: t.Literal('betaBuildLocalizations'),
    }),
  },
  { title: 'BetaBuildLocalizationUpdateRequest' },
)

export const BetaBuildLocalizationsResponseSchema = t.Object(
  {
    data: t.Array(BetaBuildLocalizationSchema),
    included: t.Optional(t.Array(BuildSchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'BetaBuildLocalizationsResponse' },
)

export const BetaGroupBetaTestersLinkagesRequestSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('betaTesters') })),
})

export const BetaGroupBetaTestersLinkagesResponseSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('betaTesters') })),
  links: PagedDocumentLinksSchema,
  meta: t.Optional(PagingInformationSchema),
})

export const BetaGroupBuildsLinkagesRequestSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('builds') })),
})

export const BetaGroupBuildsLinkagesResponseSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('builds') })),
  links: PagedDocumentLinksSchema,
  meta: t.Optional(PagingInformationSchema),
})

export const BetaGroupCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        feedbackEnabled: t.Optional(t.Boolean()),
        name: t.String(),
        publicLinkEnabled: t.Optional(t.Boolean()),
        publicLinkLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        publicLinkLimitEnabled: t.Optional(t.Boolean()),
      }),
      relationships: t.Object({
        app: t.Object({ data: t.Object({ id: t.String(), type: t.Literal('apps') }) }),
        betaTesters: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('betaTesters') }))),
          }),
        ),
        builds: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('builds') }))),
          }),
        ),
      }),
      type: t.Literal('betaGroups'),
    }),
  },
  { title: 'BetaGroupCreateRequest' },
)

export const BetaInviteTypeSchema = t.UnionEnum(['EMAIL', 'PUBLIC_LINK'], { default: undefined })

export const BetaTesterSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        email: t.Optional(t.String({ format: 'email' })),
        firstName: t.Optional(t.String()),
        inviteType: t.Optional(BetaInviteTypeSchema),
        lastName: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        apps: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('apps') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        betaGroups: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('betaGroups') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        builds: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('builds') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: t.Literal('betaTesters'),
  },
  { title: 'BetaTester' },
)

export const BetaGroupResponseSchema = t.Object(
  {
    data: BetaGroupSchema,
    included: t.Optional(t.Array(t.Union([AppSchema, BuildSchema, BetaTesterSchema]))),
    links: DocumentLinksSchema,
  },
  { title: 'BetaGroupResponse' },
)

export const BetaGroupUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          feedbackEnabled: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          publicLinkEnabled: t.Optional(t.Boolean()),
          publicLinkLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          publicLinkLimitEnabled: t.Optional(t.Boolean()),
        }),
      ),
      id: t.String(),
      type: t.Literal('betaGroups'),
    }),
  },
  { title: 'BetaGroupUpdateRequest' },
)

export const BetaGroupsResponseSchema = t.Object(
  {
    data: t.Array(BetaGroupSchema),
    included: t.Optional(t.Array(t.Union([AppSchema, BuildSchema, BetaTesterSchema]))),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'BetaGroupsResponse' },
)

export const BetaLicenseAgreementResponseSchema = t.Object(
  {
    data: BetaLicenseAgreementSchema,
    included: t.Optional(t.Array(AppSchema)),
    links: DocumentLinksSchema,
  },
  { title: 'BetaLicenseAgreementResponse' },
)

export const BetaLicenseAgreementUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(t.Object({ agreementText: t.Optional(t.String()) })),
      id: t.String(),
      type: t.Literal('betaLicenseAgreements'),
    }),
  },
  { title: 'BetaLicenseAgreementUpdateRequest' },
)

export const BetaLicenseAgreementsResponseSchema = t.Object(
  {
    data: t.Array(BetaLicenseAgreementSchema),
    included: t.Optional(t.Array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'BetaLicenseAgreementsResponse' },
)

export const BetaTesterAppsLinkagesRequestSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('apps') })),
})

export const BetaTesterAppsLinkagesResponseSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('apps') })),
  links: PagedDocumentLinksSchema,
  meta: t.Optional(PagingInformationSchema),
})

export const BetaTesterBetaGroupsLinkagesRequestSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('betaGroups') })),
})

export const BetaTesterBetaGroupsLinkagesResponseSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('betaGroups') })),
  links: PagedDocumentLinksSchema,
  meta: t.Optional(PagingInformationSchema),
})

export const BetaTesterBuildsLinkagesRequestSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('builds') })),
})

export const BetaTesterBuildsLinkagesResponseSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('builds') })),
  links: PagedDocumentLinksSchema,
  meta: t.Optional(PagingInformationSchema),
})

export const BetaTesterCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        email: t.String({ format: 'email' }),
        firstName: t.Optional(t.String()),
        lastName: t.Optional(t.String()),
      }),
      relationships: t.Optional(
        t.Object({
          betaGroups: t.Optional(
            t.Object({
              data: t.Optional(
                t.Array(t.Object({ id: t.String(), type: t.Literal('betaGroups') })),
              ),
            }),
          ),
          builds: t.Optional(
            t.Object({
              data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('builds') }))),
            }),
          ),
        }),
      ),
      type: t.Literal('betaTesters'),
    }),
  },
  { title: 'BetaTesterCreateRequest' },
)

export const BetaTesterInvitationSchema = t.Object(
  { id: t.String(), links: ResourceLinksSchema, type: t.Literal('betaTesterInvitations') },
  { title: 'BetaTesterInvitation' },
)

export const BetaTesterInvitationCreateRequestSchema = t.Object(
  {
    data: t.Object({
      relationships: t.Object({
        app: t.Object({ data: t.Object({ id: t.String(), type: t.Literal('apps') }) }),
        betaTester: t.Object({
          data: t.Object({ id: t.String(), type: t.Literal('betaTesters') }),
        }),
      }),
      type: t.Literal('betaTesterInvitations'),
    }),
  },
  { title: 'BetaTesterInvitationCreateRequest' },
)

export const BetaTesterInvitationResponseSchema = t.Object(
  { data: BetaTesterInvitationSchema, links: DocumentLinksSchema },
  { title: 'BetaTesterInvitationResponse' },
)

export const BetaTesterResponseSchema = t.Object(
  {
    data: BetaTesterSchema,
    included: t.Optional(t.Array(t.Union([AppSchema, BetaGroupSchema, BuildSchema]))),
    links: DocumentLinksSchema,
  },
  { title: 'BetaTesterResponse' },
)

export const BetaTestersResponseSchema = t.Object(
  {
    data: t.Array(BetaTesterSchema),
    included: t.Optional(t.Array(t.Union([AppSchema, BetaGroupSchema, BuildSchema]))),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'BetaTestersResponse' },
)

export const BuildAppEncryptionDeclarationLinkageRequestSchema = t.Object({
  data: t.Object({ id: t.String(), type: t.Literal('appEncryptionDeclarations') }),
})

export const BuildAppEncryptionDeclarationLinkageResponseSchema = t.Object({
  data: t.Object({ id: t.String(), type: t.Literal('appEncryptionDeclarations') }),
  links: DocumentLinksSchema,
})

export const ExternalBetaStateSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const InternalBetaStateSchema = t.UnionEnum(
  [
    'PROCESSING',
    'PROCESSING_EXCEPTION',
    'MISSING_EXPORT_COMPLIANCE',
    'READY_FOR_BETA_TESTING',
    'IN_BETA_TESTING',
    'EXPIRED',
    'IN_EXPORT_COMPLIANCE_REVIEW',
  ],
  { default: undefined },
)

export const BuildBetaDetailSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        autoNotifyEnabled: t.Optional(t.Boolean()),
        externalBuildState: t.Optional(ExternalBetaStateSchema),
        internalBuildState: t.Optional(InternalBetaStateSchema),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        build: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('builds') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
      }),
    ),
    type: t.Literal('buildBetaDetails'),
  },
  { title: 'BuildBetaDetail' },
)

export const BuildBetaDetailResponseSchema = t.Object(
  {
    data: BuildBetaDetailSchema,
    included: t.Optional(t.Array(BuildSchema)),
    links: DocumentLinksSchema,
  },
  { title: 'BuildBetaDetailResponse' },
)

export const BuildBetaDetailUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(t.Object({ autoNotifyEnabled: t.Optional(t.Boolean()) })),
      id: t.String(),
      type: t.Literal('buildBetaDetails'),
    }),
  },
  { title: 'BuildBetaDetailUpdateRequest' },
)

export const BuildBetaDetailsResponseSchema = t.Object(
  {
    data: t.Array(BuildBetaDetailSchema),
    included: t.Optional(t.Array(BuildSchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'BuildBetaDetailsResponse' },
)

export const BuildBetaGroupsLinkagesRequestSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('betaGroups') })),
})

export const BuildBetaNotificationSchema = t.Object(
  { id: t.String(), links: ResourceLinksSchema, type: t.Literal('buildBetaNotifications') },
  { title: 'BuildBetaNotification' },
)

export const BuildBetaNotificationCreateRequestSchema = t.Object(
  {
    data: t.Object({
      relationships: t.Object({
        build: t.Object({ data: t.Object({ id: t.String(), type: t.Literal('builds') }) }),
      }),
      type: t.Literal('buildBetaNotifications'),
    }),
  },
  { title: 'BuildBetaNotificationCreateRequest' },
)

export const BuildBetaNotificationResponseSchema = t.Object(
  { data: BuildBetaNotificationSchema, links: DocumentLinksSchema },
  { title: 'BuildBetaNotificationResponse' },
)

export const IconAssetTypeSchema = t.UnionEnum(
  ['APP_STORE', 'MESSAGES_APP_STORE', 'WATCH_APP_STORE', 'TV_OS_HOME_SCREEN', 'TV_OS_TOP_SHELF'],
  { default: undefined },
)

export const BuildIconSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        iconAsset: t.Optional(ImageAssetSchema),
        iconType: t.Optional(IconAssetTypeSchema),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    type: t.Literal('buildIcons'),
  },
  { title: 'BuildIcon' },
)

export const BuildIconsResponseSchema = t.Object(
  {
    data: t.Array(BuildIconSchema),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'BuildIconsResponse' },
)

export const BuildIndividualTestersLinkagesRequestSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('betaTesters') })),
})

export const BuildIndividualTestersLinkagesResponseSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('betaTesters') })),
  links: PagedDocumentLinksSchema,
  meta: t.Optional(PagingInformationSchema),
})

export const DiagnosticSignatureSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        diagnosticType: t.Optional(t.Literal('DISK_WRITES')),
        signature: t.Optional(t.String()),
        weight: t.Optional(t.Number()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    type: t.Literal('diagnosticSignatures'),
  },
  { title: 'DiagnosticSignature' },
)

export const BuildResponseSchema = t.Object(
  {
    data: BuildSchema,
    included: t.Optional(
      t.Array(
        t.Union([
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
  },
  { title: 'BuildResponse' },
)

export const BuildUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          expired: t.Optional(t.Boolean()),
          usesNonExemptEncryption: t.Optional(t.Boolean()),
        }),
      ),
      id: t.String(),
      relationships: t.Optional(
        t.Object({
          appEncryptionDeclaration: t.Optional(
            t.Object({
              data: t.Optional(
                t.Object({ id: t.String(), type: t.Literal('appEncryptionDeclarations') }),
              ),
            }),
          ),
        }),
      ),
      type: t.Literal('builds'),
    }),
  },
  { title: 'BuildUpdateRequest' },
)

export const BuildsResponseSchema = t.Object(
  {
    data: t.Array(BuildSchema),
    included: t.Optional(
      t.Array(
        t.Union([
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
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'BuildsResponse' },
)

export const BundleIdPlatformSchema = t.UnionEnum(['IOS', 'MAC_OS'], { default: undefined })

export const BundleIdSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        identifier: t.Optional(t.String()),
        name: t.Optional(t.String()),
        platform: t.Optional(BundleIdPlatformSchema),
        seedId: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        app: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('apps') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        bundleIdCapabilities: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('bundleIdCapabilities') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        profiles: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('profiles') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: t.Literal('bundleIds'),
  },
  { title: 'BundleId' },
)

export const CapabilityTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const CapabilityOptionSchema = t.Object({
  description: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  enabledByDefault: t.Optional(t.Boolean()),
  key: t.Optional(
    t.UnionEnum(
      [
        'XCODE_5',
        'XCODE_6',
        'COMPLETE_PROTECTION',
        'PROTECTED_UNLESS_OPEN',
        'PROTECTED_UNTIL_FIRST_USER_AUTH',
        'PRIMARY_APP_CONSENT',
      ],
      { default: undefined },
    ),
  ),
  name: t.Optional(t.String()),
  supportsWildcard: t.Optional(t.Boolean()),
})

export const CapabilitySettingSchema = t.Object({
  allowedInstances: t.Optional(
    t.UnionEnum(['ENTRY', 'SINGLE', 'MULTIPLE'], { default: undefined }),
  ),
  description: t.Optional(t.String()),
  enabledByDefault: t.Optional(t.Boolean()),
  key: t.Optional(
    t.UnionEnum(
      ['ICLOUD_VERSION', 'DATA_PROTECTION_PERMISSION_LEVEL', 'APPLE_ID_AUTH_APP_CONSENT'],
      { default: undefined },
    ),
  ),
  minInstances: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  options: t.Optional(t.Array(CapabilityOptionSchema)),
  visible: t.Optional(t.Boolean()),
})

export const BundleIdCapabilitySchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        capabilityType: t.Optional(CapabilityTypeSchema),
        settings: t.Optional(t.Array(CapabilitySettingSchema)),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    type: t.Literal('bundleIdCapabilities'),
  },
  { title: 'BundleIdCapability' },
)

export const BundleIdCapabilitiesResponseSchema = t.Object(
  {
    data: t.Array(BundleIdCapabilitySchema),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'BundleIdCapabilitiesResponse' },
)

export const BundleIdCapabilityCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        capabilityType: CapabilityTypeSchema,
        settings: t.Optional(t.Array(CapabilitySettingSchema)),
      }),
      relationships: t.Object({
        bundleId: t.Object({ data: t.Object({ id: t.String(), type: t.Literal('bundleIds') }) }),
      }),
      type: t.Literal('bundleIdCapabilities'),
    }),
  },
  { title: 'BundleIdCapabilityCreateRequest' },
)

export const BundleIdCapabilityResponseSchema = t.Object(
  { data: BundleIdCapabilitySchema, links: DocumentLinksSchema },
  { title: 'BundleIdCapabilityResponse' },
)

export const BundleIdCapabilityUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          capabilityType: t.Optional(CapabilityTypeSchema),
          settings: t.Optional(t.Array(CapabilitySettingSchema)),
        }),
      ),
      id: t.String(),
      type: t.Literal('bundleIdCapabilities'),
    }),
  },
  { title: 'BundleIdCapabilityUpdateRequest' },
)

export const BundleIdCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        identifier: t.String(),
        name: t.String(),
        platform: BundleIdPlatformSchema,
        seedId: t.Optional(t.String()),
      }),
      type: t.Literal('bundleIds'),
    }),
  },
  { title: 'BundleIdCreateRequest' },
)

export const ProfileSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        createdDate: t.Optional(t.Date()),
        expirationDate: t.Optional(t.Date()),
        name: t.Optional(t.String()),
        platform: t.Optional(BundleIdPlatformSchema),
        profileContent: t.Optional(t.String()),
        profileState: t.Optional(t.UnionEnum(['ACTIVE', 'INVALID'], { default: undefined })),
        profileType: t.Optional(
          t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
        ),
        uuid: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        bundleId: t.Optional(
          t.Object({
            data: t.Optional(t.Object({ id: t.String(), type: t.Literal('bundleIds') })),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
          }),
        ),
        certificates: t.Optional(
          t.Object({
            data: t.Optional(
              t.Array(t.Object({ id: t.String(), type: t.Literal('certificates') })),
            ),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
        devices: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('devices') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: t.Literal('profiles'),
  },
  { title: 'Profile' },
)

export const BundleIdResponseSchema = t.Object(
  {
    data: BundleIdSchema,
    included: t.Optional(t.Array(t.Union([ProfileSchema, BundleIdCapabilitySchema, AppSchema]))),
    links: DocumentLinksSchema,
  },
  { title: 'BundleIdResponse' },
)

export const BundleIdUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(t.Object({ name: t.Optional(t.String()) })),
      id: t.String(),
      type: t.Literal('bundleIds'),
    }),
  },
  { title: 'BundleIdUpdateRequest' },
)

export const BundleIdsResponseSchema = t.Object(
  {
    data: t.Array(BundleIdSchema),
    included: t.Optional(t.Array(t.Union([ProfileSchema, BundleIdCapabilitySchema, AppSchema]))),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'BundleIdsResponse' },
)

export const CertificateTypeSchema = t.UnionEnum(
  [
    'IOS_DEVELOPMENT',
    'IOS_DISTRIBUTION',
    'MAC_APP_DISTRIBUTION',
    'MAC_INSTALLER_DISTRIBUTION',
    'MAC_APP_DEVELOPMENT',
    'DEVELOPER_ID_KEXT',
    'DEVELOPER_ID_APPLICATION',
    'DEVELOPMENT',
    'DISTRIBUTION',
  ],
  { default: undefined },
)

export const CertificateSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        certificateContent: t.Optional(t.String()),
        certificateType: t.Optional(CertificateTypeSchema),
        displayName: t.Optional(t.String()),
        expirationDate: t.Optional(t.Date()),
        name: t.Optional(t.String()),
        platform: t.Optional(BundleIdPlatformSchema),
        serialNumber: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    type: t.Literal('certificates'),
  },
  { title: 'Certificate' },
)

export const CertificateCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({ certificateType: CertificateTypeSchema, csrContent: t.String() }),
      type: t.Literal('certificates'),
    }),
  },
  { title: 'CertificateCreateRequest' },
)

export const CertificateResponseSchema = t.Object(
  { data: CertificateSchema, links: DocumentLinksSchema },
  { title: 'CertificateResponse' },
)

export const CertificatesResponseSchema = t.Object(
  {
    data: t.Array(CertificateSchema),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'CertificatesResponse' },
)

export const DeviceSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        addedDate: t.Optional(t.Date()),
        deviceClass: t.Optional(
          t.UnionEnum(['APPLE_WATCH', 'IPAD', 'IPHONE', 'IPOD', 'APPLE_TV', 'MAC'], {
            default: undefined,
          }),
        ),
        model: t.Optional(t.String()),
        name: t.Optional(t.String()),
        platform: t.Optional(BundleIdPlatformSchema),
        status: t.Optional(t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })),
        udid: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    type: t.Literal('devices'),
  },
  { title: 'Device' },
)

export const DeviceCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        name: t.String(),
        platform: BundleIdPlatformSchema,
        udid: t.String(),
      }),
      type: t.Literal('devices'),
    }),
  },
  { title: 'DeviceCreateRequest' },
)

export const DeviceResponseSchema = t.Object(
  { data: DeviceSchema, links: DocumentLinksSchema },
  { title: 'DeviceResponse' },
)

export const DeviceUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          name: t.Optional(t.String()),
          status: t.Optional(t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })),
        }),
      ),
      id: t.String(),
      type: t.Literal('devices'),
    }),
  },
  { title: 'DeviceUpdateRequest' },
)

export const DevicesResponseSchema = t.Object(
  {
    data: t.Array(DeviceSchema),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'DevicesResponse' },
)

export const DiagnosticLogSchema = t.Object(
  { id: t.String(), links: ResourceLinksSchema, type: t.Literal('diagnosticLogs') },
  { title: 'DiagnosticLog' },
)

export const DiagnosticLogsResponseSchema = t.Object(
  {
    data: t.Array(DiagnosticLogSchema),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'DiagnosticLogsResponse' },
)

export const DiagnosticSignaturesResponseSchema = t.Object(
  {
    data: t.Array(DiagnosticSignatureSchema),
    included: t.Optional(t.Array(DiagnosticLogSchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'DiagnosticSignaturesResponse' },
)

export const EndUserLicenseAgreementCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({ agreementText: t.String() }),
      relationships: t.Object({
        app: t.Object({ data: t.Object({ id: t.String(), type: t.Literal('apps') }) }),
        territories: t.Object({
          data: t.Array(t.Object({ id: t.String(), type: t.Literal('territories') })),
        }),
      }),
      type: t.Literal('endUserLicenseAgreements'),
    }),
  },
  { title: 'EndUserLicenseAgreementCreateRequest' },
)

export const EndUserLicenseAgreementResponseSchema = t.Object(
  {
    data: EndUserLicenseAgreementSchema,
    included: t.Optional(t.Array(TerritorySchema)),
    links: DocumentLinksSchema,
  },
  { title: 'EndUserLicenseAgreementResponse' },
)

export const EndUserLicenseAgreementUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(t.Object({ agreementText: t.Optional(t.String()) })),
      id: t.String(),
      relationships: t.Optional(
        t.Object({
          territories: t.Optional(
            t.Object({
              data: t.Optional(
                t.Array(t.Object({ id: t.String(), type: t.Literal('territories') })),
              ),
            }),
          ),
        }),
      ),
      type: t.Literal('endUserLicenseAgreements'),
    }),
  },
  { title: 'EndUserLicenseAgreementUpdateRequest' },
)

export const ErrorResponseSchema = t.Object({
  errors: t.Optional(
    t.Array(
      t.Object({
        code: t.String(),
        detail: t.String(),
        id: t.Optional(t.String()),
        source: t.Optional(
          t.Union([
            t.Object({ pointer: t.Optional(t.String()) }, { title: 'JsonPointer' }),
            t.Object({ parameter: t.Optional(t.String()) }, { title: 'Parameter' }),
          ]),
        ),
        status: t.String(),
        title: t.String(),
      }),
    ),
  ),
})

export const GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('gameCenterEnabledVersions') })),
})

export const GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('gameCenterEnabledVersions') })),
  links: PagedDocumentLinksSchema,
  meta: t.Optional(PagingInformationSchema),
})

export const GameCenterEnabledVersionsResponseSchema = t.Object(
  {
    data: t.Array(GameCenterEnabledVersionSchema),
    included: t.Optional(t.Array(GameCenterEnabledVersionSchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'GameCenterEnabledVersionsResponse' },
)

export const IdfaDeclarationCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        attributesActionWithPreviousAd: t.Boolean(),
        attributesAppInstallationToPreviousAd: t.Boolean(),
        honorsLimitedAdTracking: t.Boolean(),
        servesAds: t.Boolean(),
      }),
      relationships: t.Object({
        appStoreVersion: t.Object({
          data: t.Object({ id: t.String(), type: t.Literal('appStoreVersions') }),
        }),
      }),
      type: t.Literal('idfaDeclarations'),
    }),
  },
  { title: 'IdfaDeclarationCreateRequest' },
)

export const IdfaDeclarationResponseSchema = t.Object(
  { data: IdfaDeclarationSchema, links: DocumentLinksSchema },
  { title: 'IdfaDeclarationResponse' },
)

export const IdfaDeclarationUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          attributesActionWithPreviousAd: t.Optional(t.Boolean()),
          attributesAppInstallationToPreviousAd: t.Optional(t.Boolean()),
          honorsLimitedAdTracking: t.Optional(t.Boolean()),
          servesAds: t.Optional(t.Boolean()),
        }),
      ),
      id: t.String(),
      type: t.Literal('idfaDeclarations'),
    }),
  },
  { title: 'IdfaDeclarationUpdateRequest' },
)

export const InAppPurchaseResponseSchema = t.Object(
  { data: InAppPurchaseSchema, links: DocumentLinksSchema },
  { title: 'InAppPurchaseResponse' },
)

export const InAppPurchasesResponseSchema = t.Object(
  {
    data: t.Array(InAppPurchaseSchema),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'InAppPurchasesResponse' },
)

export const PerfPowerMetricsResponseSchema = t.Object(
  {
    data: t.Array(PerfPowerMetricSchema),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'PerfPowerMetricsResponse' },
)

export const PreReleaseVersionsResponseSchema = t.Object(
  {
    data: t.Array(PrereleaseVersionSchema),
    included: t.Optional(t.Array(t.Union([BuildSchema, AppSchema]))),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'PreReleaseVersionsResponse' },
)

export const PrereleaseVersionResponseSchema = t.Object(
  {
    data: PrereleaseVersionSchema,
    included: t.Optional(t.Array(t.Union([BuildSchema, AppSchema]))),
    links: DocumentLinksSchema,
  },
  { title: 'PrereleaseVersionResponse' },
)

export const ProfileCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        name: t.String(),
        profileType: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
      }),
      relationships: t.Object({
        bundleId: t.Object({ data: t.Object({ id: t.String(), type: t.Literal('bundleIds') }) }),
        certificates: t.Object({
          data: t.Array(t.Object({ id: t.String(), type: t.Literal('certificates') })),
        }),
        devices: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('devices') }))),
          }),
        ),
      }),
      type: t.Literal('profiles'),
    }),
  },
  { title: 'ProfileCreateRequest' },
)

export const ProfileResponseSchema = t.Object(
  {
    data: ProfileSchema,
    included: t.Optional(t.Array(t.Union([BundleIdSchema, DeviceSchema, CertificateSchema]))),
    links: DocumentLinksSchema,
  },
  { title: 'ProfileResponse' },
)

export const ProfilesResponseSchema = t.Object(
  {
    data: t.Array(ProfileSchema),
    included: t.Optional(t.Array(t.Union([BundleIdSchema, DeviceSchema, CertificateSchema]))),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'ProfilesResponse' },
)

export const RoutingAppCoverageCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        fileName: t.String(),
        fileSize: t.Integer({ maximum: 9007199254740991 }),
      }),
      relationships: t.Object({
        appStoreVersion: t.Object({
          data: t.Object({ id: t.String(), type: t.Literal('appStoreVersions') }),
        }),
      }),
      type: t.Literal('routingAppCoverages'),
    }),
  },
  { title: 'RoutingAppCoverageCreateRequest' },
)

export const RoutingAppCoverageResponseSchema = t.Object(
  { data: RoutingAppCoverageSchema, links: DocumentLinksSchema },
  { title: 'RoutingAppCoverageResponse' },
)

export const RoutingAppCoverageUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({ sourceFileChecksum: t.Optional(t.String()), uploaded: t.Optional(t.Boolean()) }),
      ),
      id: t.String(),
      type: t.Literal('routingAppCoverages'),
    }),
  },
  { title: 'RoutingAppCoverageUpdateRequest' },
)

export const TerritoriesResponseSchema = t.Object(
  {
    data: t.Array(TerritorySchema),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'TerritoriesResponse' },
)

export const TerritoryResponseSchema = t.Object(
  { data: TerritorySchema, links: DocumentLinksSchema },
  { title: 'TerritoryResponse' },
)

export const UserRoleSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const UserSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        allAppsVisible: t.Optional(t.Boolean()),
        firstName: t.Optional(t.String()),
        lastName: t.Optional(t.String()),
        provisioningAllowed: t.Optional(t.Boolean()),
        roles: t.Optional(t.Array(UserRoleSchema)),
        username: t.Optional(t.String()),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        visibleApps: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('apps') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: t.Literal('users'),
  },
  { title: 'User' },
)

export const UserInvitationSchema = t.Object(
  {
    attributes: t.Optional(
      t.Object({
        allAppsVisible: t.Optional(t.Boolean()),
        email: t.Optional(t.String({ format: 'email' })),
        expirationDate: t.Optional(t.Date()),
        firstName: t.Optional(t.String()),
        lastName: t.Optional(t.String()),
        provisioningAllowed: t.Optional(t.Boolean()),
        roles: t.Optional(t.Array(UserRoleSchema)),
      }),
    ),
    id: t.String(),
    links: ResourceLinksSchema,
    relationships: t.Optional(
      t.Object({
        visibleApps: t.Optional(
          t.Object({
            data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('apps') }))),
            links: t.Optional(
              t.Object({
                related: t.Optional(t.String({ format: 'uri-reference' })),
                self: t.Optional(t.String({ format: 'uri-reference' })),
              }),
            ),
            meta: t.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: t.Literal('userInvitations'),
  },
  { title: 'UserInvitation' },
)

export const UserInvitationCreateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Object({
        allAppsVisible: t.Optional(t.Boolean()),
        email: t.String({ format: 'email' }),
        firstName: t.String(),
        lastName: t.String(),
        provisioningAllowed: t.Optional(t.Boolean()),
        roles: t.Array(UserRoleSchema),
      }),
      relationships: t.Optional(
        t.Object({
          visibleApps: t.Optional(
            t.Object({
              data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('apps') }))),
            }),
          ),
        }),
      ),
      type: t.Literal('userInvitations'),
    }),
  },
  { title: 'UserInvitationCreateRequest' },
)

export const UserInvitationResponseSchema = t.Object(
  {
    data: UserInvitationSchema,
    included: t.Optional(t.Array(AppSchema)),
    links: DocumentLinksSchema,
  },
  { title: 'UserInvitationResponse' },
)

export const UserInvitationsResponseSchema = t.Object(
  {
    data: t.Array(UserInvitationSchema),
    included: t.Optional(t.Array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'UserInvitationsResponse' },
)

export const UserResponseSchema = t.Object(
  { data: UserSchema, included: t.Optional(t.Array(AppSchema)), links: DocumentLinksSchema },
  { title: 'UserResponse' },
)

export const UserUpdateRequestSchema = t.Object(
  {
    data: t.Object({
      attributes: t.Optional(
        t.Object({
          allAppsVisible: t.Optional(t.Boolean()),
          provisioningAllowed: t.Optional(t.Boolean()),
          roles: t.Optional(t.Array(UserRoleSchema)),
        }),
      ),
      id: t.String(),
      relationships: t.Optional(
        t.Object({
          visibleApps: t.Optional(
            t.Object({
              data: t.Optional(t.Array(t.Object({ id: t.String(), type: t.Literal('apps') }))),
            }),
          ),
        }),
      ),
      type: t.Literal('users'),
    }),
  },
  { title: 'UserUpdateRequest' },
)

export const UserVisibleAppsLinkagesRequestSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('apps') })),
})

export const UserVisibleAppsLinkagesResponseSchema = t.Object({
  data: t.Array(t.Object({ id: t.String(), type: t.Literal('apps') })),
  links: PagedDocumentLinksSchema,
  meta: t.Optional(PagingInformationSchema),
})

export const UsersResponseSchema = t.Object(
  {
    data: t.Array(UserSchema),
    included: t.Optional(t.Array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: t.Optional(PagingInformationSchema),
  },
  { title: 'UsersResponse' },
)
