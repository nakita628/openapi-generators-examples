import { Type, type Static } from 'typebox'

export const KidsAgeBandSchema = Type.Union(
  [Type.Literal('FIVE_AND_UNDER'), Type.Literal('SIX_TO_EIGHT'), Type.Literal('NINE_TO_ELEVEN')],
  { ref: 'KidsAgeBand' },
)

export type KidsAgeBand = Static<typeof KidsAgeBandSchema>

export const ResourceLinksSchema = Type.Object({ self: Type.String() }, { ref: 'ResourceLinks' })

export type ResourceLinks = Static<typeof ResourceLinksSchema>

export const AgeRatingDeclarationSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        alcoholTobaccoOrDrugUseOrReferences: Type.Optional(
          Type.Union([
            Type.Literal('NONE'),
            Type.Literal('INFREQUENT_OR_MILD'),
            Type.Literal('FREQUENT_OR_INTENSE'),
          ]),
        ),
        contests: Type.Optional(
          Type.Union([
            Type.Literal('NONE'),
            Type.Literal('INFREQUENT_OR_MILD'),
            Type.Literal('FREQUENT_OR_INTENSE'),
          ]),
        ),
        gambling: Type.Optional(Type.Boolean()),
        gamblingAndContests: Type.Optional(Type.Boolean({ deprecated: true })),
        gamblingSimulated: Type.Optional(
          Type.Union([
            Type.Literal('NONE'),
            Type.Literal('INFREQUENT_OR_MILD'),
            Type.Literal('FREQUENT_OR_INTENSE'),
          ]),
        ),
        horrorOrFearThemes: Type.Optional(
          Type.Union([
            Type.Literal('NONE'),
            Type.Literal('INFREQUENT_OR_MILD'),
            Type.Literal('FREQUENT_OR_INTENSE'),
          ]),
        ),
        kidsAgeBand: Type.Optional(KidsAgeBandSchema),
        matureOrSuggestiveThemes: Type.Optional(
          Type.Union([
            Type.Literal('NONE'),
            Type.Literal('INFREQUENT_OR_MILD'),
            Type.Literal('FREQUENT_OR_INTENSE'),
          ]),
        ),
        medicalOrTreatmentInformation: Type.Optional(
          Type.Union([
            Type.Literal('NONE'),
            Type.Literal('INFREQUENT_OR_MILD'),
            Type.Literal('FREQUENT_OR_INTENSE'),
          ]),
        ),
        profanityOrCrudeHumor: Type.Optional(
          Type.Union([
            Type.Literal('NONE'),
            Type.Literal('INFREQUENT_OR_MILD'),
            Type.Literal('FREQUENT_OR_INTENSE'),
          ]),
        ),
        seventeenPlus: Type.Optional(Type.Boolean()),
        sexualContentGraphicAndNudity: Type.Optional(
          Type.Union([
            Type.Literal('NONE'),
            Type.Literal('INFREQUENT_OR_MILD'),
            Type.Literal('FREQUENT_OR_INTENSE'),
          ]),
        ),
        sexualContentOrNudity: Type.Optional(
          Type.Union([
            Type.Literal('NONE'),
            Type.Literal('INFREQUENT_OR_MILD'),
            Type.Literal('FREQUENT_OR_INTENSE'),
          ]),
        ),
        unrestrictedWebAccess: Type.Optional(Type.Boolean()),
        violenceCartoonOrFantasy: Type.Optional(
          Type.Union([
            Type.Literal('NONE'),
            Type.Literal('INFREQUENT_OR_MILD'),
            Type.Literal('FREQUENT_OR_INTENSE'),
          ]),
        ),
        violenceRealistic: Type.Optional(
          Type.Union([
            Type.Literal('NONE'),
            Type.Literal('INFREQUENT_OR_MILD'),
            Type.Literal('FREQUENT_OR_INTENSE'),
          ]),
        ),
        violenceRealisticProlongedGraphicOrSadistic: Type.Optional(
          Type.Union([
            Type.Literal('NONE'),
            Type.Literal('INFREQUENT_OR_MILD'),
            Type.Literal('FREQUENT_OR_INTENSE'),
          ]),
        ),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    type: Type.Literal('ageRatingDeclarations'),
  },
  { ref: 'AgeRatingDeclaration' },
)

export type AgeRatingDeclaration = Static<typeof AgeRatingDeclarationSchema>

export const DocumentLinksSchema = Type.Object({ self: Type.String() }, { ref: 'DocumentLinks' })

export type DocumentLinks = Static<typeof DocumentLinksSchema>

export const AgeRatingDeclarationResponseSchema = Type.Object(
  { data: AgeRatingDeclarationSchema, links: DocumentLinksSchema },
  { ref: 'AgeRatingDeclarationResponse' },
)

export type AgeRatingDeclarationResponse = Static<typeof AgeRatingDeclarationResponseSchema>

export const AgeRatingDeclarationUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          alcoholTobaccoOrDrugUseOrReferences: Type.Optional(
            Type.Union([
              Type.Literal('NONE'),
              Type.Literal('INFREQUENT_OR_MILD'),
              Type.Literal('FREQUENT_OR_INTENSE'),
            ]),
          ),
          contests: Type.Optional(
            Type.Union([
              Type.Literal('NONE'),
              Type.Literal('INFREQUENT_OR_MILD'),
              Type.Literal('FREQUENT_OR_INTENSE'),
            ]),
          ),
          gambling: Type.Optional(Type.Boolean()),
          gamblingAndContests: Type.Optional(Type.Boolean({ deprecated: true })),
          gamblingSimulated: Type.Optional(
            Type.Union([
              Type.Literal('NONE'),
              Type.Literal('INFREQUENT_OR_MILD'),
              Type.Literal('FREQUENT_OR_INTENSE'),
            ]),
          ),
          horrorOrFearThemes: Type.Optional(
            Type.Union([
              Type.Literal('NONE'),
              Type.Literal('INFREQUENT_OR_MILD'),
              Type.Literal('FREQUENT_OR_INTENSE'),
            ]),
          ),
          kidsAgeBand: Type.Optional(KidsAgeBandSchema),
          matureOrSuggestiveThemes: Type.Optional(
            Type.Union([
              Type.Literal('NONE'),
              Type.Literal('INFREQUENT_OR_MILD'),
              Type.Literal('FREQUENT_OR_INTENSE'),
            ]),
          ),
          medicalOrTreatmentInformation: Type.Optional(
            Type.Union([
              Type.Literal('NONE'),
              Type.Literal('INFREQUENT_OR_MILD'),
              Type.Literal('FREQUENT_OR_INTENSE'),
            ]),
          ),
          profanityOrCrudeHumor: Type.Optional(
            Type.Union([
              Type.Literal('NONE'),
              Type.Literal('INFREQUENT_OR_MILD'),
              Type.Literal('FREQUENT_OR_INTENSE'),
            ]),
          ),
          seventeenPlus: Type.Optional(Type.Boolean()),
          sexualContentGraphicAndNudity: Type.Optional(
            Type.Union([
              Type.Literal('NONE'),
              Type.Literal('INFREQUENT_OR_MILD'),
              Type.Literal('FREQUENT_OR_INTENSE'),
            ]),
          ),
          sexualContentOrNudity: Type.Optional(
            Type.Union([
              Type.Literal('NONE'),
              Type.Literal('INFREQUENT_OR_MILD'),
              Type.Literal('FREQUENT_OR_INTENSE'),
            ]),
          ),
          unrestrictedWebAccess: Type.Optional(Type.Boolean()),
          violenceCartoonOrFantasy: Type.Optional(
            Type.Union([
              Type.Literal('NONE'),
              Type.Literal('INFREQUENT_OR_MILD'),
              Type.Literal('FREQUENT_OR_INTENSE'),
            ]),
          ),
          violenceRealistic: Type.Optional(
            Type.Union([
              Type.Literal('NONE'),
              Type.Literal('INFREQUENT_OR_MILD'),
              Type.Literal('FREQUENT_OR_INTENSE'),
            ]),
          ),
          violenceRealisticProlongedGraphicOrSadistic: Type.Optional(
            Type.Union([
              Type.Literal('NONE'),
              Type.Literal('INFREQUENT_OR_MILD'),
              Type.Literal('FREQUENT_OR_INTENSE'),
            ]),
          ),
        }),
      ),
      id: Type.String(),
      type: Type.Literal('ageRatingDeclarations'),
    }),
  },
  { ref: 'AgeRatingDeclarationUpdateRequest' },
)

export type AgeRatingDeclarationUpdateRequest = Static<
  typeof AgeRatingDeclarationUpdateRequestSchema
>

export const PagingInformationSchema = Type.Object(
  { paging: Type.Object({ limit: Type.Integer(), total: Type.Integer() }) },
  { ref: 'PagingInformation' },
)

export type PagingInformation = Static<typeof PagingInformationSchema>

export const AppSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        availableInNewTerritories: Type.Optional(Type.Boolean()),
        bundleId: Type.Optional(Type.String()),
        contentRightsDeclaration: Type.Optional(
          Type.Union([
            Type.Literal('DOES_NOT_USE_THIRD_PARTY_CONTENT'),
            Type.Literal('USES_THIRD_PARTY_CONTENT'),
          ]),
        ),
        isOrEverWasMadeForKids: Type.Optional(Type.Boolean()),
        name: Type.Optional(Type.String()),
        primaryLocale: Type.Optional(Type.String()),
        sku: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        appInfos: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('appInfos') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        appStoreVersions: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(
                Type.Object({ id: Type.String(), type: Type.Literal('appStoreVersions') }),
              ),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        availableTerritories: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('territories') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        betaAppLocalizations: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(
                Type.Object({ id: Type.String(), type: Type.Literal('betaAppLocalizations') }),
              ),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        betaAppReviewDetail: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('betaAppReviewDetails') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        betaGroups: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('betaGroups') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        betaLicenseAgreement: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('betaLicenseAgreements') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        builds: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('builds') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        endUserLicenseAgreement: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('endUserLicenseAgreements') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        gameCenterEnabledVersions: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(
                Type.Object({ id: Type.String(), type: Type.Literal('gameCenterEnabledVersions') }),
              ),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        inAppPurchases: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('inAppPurchases') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        preOrder: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appPreOrders') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        preReleaseVersions: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(
                Type.Object({ id: Type.String(), type: Type.Literal('preReleaseVersions') }),
              ),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        prices: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('appPrices') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: Type.Literal('apps'),
  },
  { ref: 'App' },
)

export type App = Static<typeof AppSchema>

export const AppBetaTestersLinkagesRequestSchema = Type.Object(
  { data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('betaTesters') })) },
  { ref: 'AppBetaTestersLinkagesRequest' },
)

export type AppBetaTestersLinkagesRequest = Static<typeof AppBetaTestersLinkagesRequestSchema>

export const PlatformSchema = Type.Union(
  [Type.Literal('IOS'), Type.Literal('MAC_OS'), Type.Literal('TV_OS')],
  { ref: 'Platform' },
)

export type Platform = Static<typeof PlatformSchema>

export const AppCategorySchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({ platforms: Type.Optional(Type.Array(PlatformSchema)) }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        parent: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appCategories') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        subcategories: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('appCategories') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: Type.Literal('appCategories'),
  },
  { ref: 'AppCategory' },
)

export type AppCategory = Static<typeof AppCategorySchema>

export const PagedDocumentLinksSchema = Type.Object(
  { first: Type.Optional(Type.String()), next: Type.Optional(Type.String()), self: Type.String() },
  { ref: 'PagedDocumentLinks' },
)

export type PagedDocumentLinks = Static<typeof PagedDocumentLinksSchema>

export const AppCategoriesResponseSchema = Type.Object(
  {
    data: Type.Array(AppCategorySchema),
    included: Type.Optional(Type.Array(Type.Union([AppCategorySchema, AppCategorySchema]))),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppCategoriesResponse' },
)

export type AppCategoriesResponse = Static<typeof AppCategoriesResponseSchema>

export const AppCategoryResponseSchema = Type.Object(
  {
    data: AppCategorySchema,
    included: Type.Optional(Type.Array(Type.Union([AppCategorySchema, AppCategorySchema]))),
    links: DocumentLinksSchema,
  },
  { ref: 'AppCategoryResponse' },
)

export type AppCategoryResponse = Static<typeof AppCategoryResponseSchema>

export const AppEncryptionDeclarationStateSchema = Type.Union(
  [
    Type.Literal('IN_REVIEW'),
    Type.Literal('APPROVED'),
    Type.Literal('REJECTED'),
    Type.Literal('INVALID'),
    Type.Literal('EXPIRED'),
  ],
  { ref: 'AppEncryptionDeclarationState' },
)

export type AppEncryptionDeclarationState = Static<typeof AppEncryptionDeclarationStateSchema>

export const AppEncryptionDeclarationSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        appEncryptionDeclarationState: Type.Optional(AppEncryptionDeclarationStateSchema),
        availableOnFrenchStore: Type.Optional(Type.Boolean()),
        codeValue: Type.Optional(Type.String()),
        containsProprietaryCryptography: Type.Optional(Type.Boolean()),
        containsThirdPartyCryptography: Type.Optional(Type.Boolean()),
        documentName: Type.Optional(Type.String()),
        documentType: Type.Optional(Type.String()),
        documentUrl: Type.Optional(Type.String()),
        exempt: Type.Optional(Type.Boolean()),
        platform: Type.Optional(PlatformSchema),
        uploadedDate: Type.Optional(Type.String({ format: 'date-time' })),
        usesEncryption: Type.Optional(Type.Boolean()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        app: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appEncryptionDeclarations'),
  },
  { ref: 'AppEncryptionDeclaration' },
)

export type AppEncryptionDeclaration = Static<typeof AppEncryptionDeclarationSchema>

export const AppEncryptionDeclarationBuildsLinkagesRequestSchema = Type.Object(
  { data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('builds') })) },
  { ref: 'AppEncryptionDeclarationBuildsLinkagesRequest' },
)

export type AppEncryptionDeclarationBuildsLinkagesRequest = Static<
  typeof AppEncryptionDeclarationBuildsLinkagesRequestSchema
>

export const AppEncryptionDeclarationResponseSchema = Type.Object(
  {
    data: AppEncryptionDeclarationSchema,
    included: Type.Optional(Type.Array(AppSchema)),
    links: DocumentLinksSchema,
  },
  { ref: 'AppEncryptionDeclarationResponse' },
)

export type AppEncryptionDeclarationResponse = Static<typeof AppEncryptionDeclarationResponseSchema>

export const AppEncryptionDeclarationsResponseSchema = Type.Object(
  {
    data: Type.Array(AppEncryptionDeclarationSchema),
    included: Type.Optional(Type.Array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppEncryptionDeclarationsResponse' },
)

export type AppEncryptionDeclarationsResponse = Static<
  typeof AppEncryptionDeclarationsResponseSchema
>

export const AppStoreAgeRatingSchema = Type.Union(
  [
    Type.Literal('FOUR_PLUS'),
    Type.Literal('NINE_PLUS'),
    Type.Literal('TWELVE_PLUS'),
    Type.Literal('SEVENTEEN_PLUS'),
  ],
  { ref: 'AppStoreAgeRating' },
)

export type AppStoreAgeRating = Static<typeof AppStoreAgeRatingSchema>

export const AppStoreVersionStateSchema = Type.Union(
  [
    Type.Literal('DEVELOPER_REMOVED_FROM_SALE'),
    Type.Literal('DEVELOPER_REJECTED'),
    Type.Literal('IN_REVIEW'),
    Type.Literal('INVALID_BINARY'),
    Type.Literal('METADATA_REJECTED'),
    Type.Literal('PENDING_APPLE_RELEASE'),
    Type.Literal('PENDING_CONTRACT'),
    Type.Literal('PENDING_DEVELOPER_RELEASE'),
    Type.Literal('PREPARE_FOR_SUBMISSION'),
    Type.Literal('PREORDER_READY_FOR_SALE'),
    Type.Literal('PROCESSING_FOR_APP_STORE'),
    Type.Literal('READY_FOR_SALE'),
    Type.Literal('REJECTED'),
    Type.Literal('REMOVED_FROM_SALE'),
    Type.Literal('WAITING_FOR_EXPORT_COMPLIANCE'),
    Type.Literal('WAITING_FOR_REVIEW'),
    Type.Literal('REPLACED_WITH_NEW_VERSION'),
  ],
  { ref: 'AppStoreVersionState' },
)

export type AppStoreVersionState = Static<typeof AppStoreVersionStateSchema>

export const BrazilAgeRatingSchema = Type.Union(
  [
    Type.Literal('L'),
    Type.Literal('TEN'),
    Type.Literal('TWELVE'),
    Type.Literal('FOURTEEN'),
    Type.Literal('SIXTEEN'),
    Type.Literal('EIGHTEEN'),
  ],
  { ref: 'BrazilAgeRating' },
)

export type BrazilAgeRating = Static<typeof BrazilAgeRatingSchema>

export const AppInfoSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        appStoreAgeRating: Type.Optional(AppStoreAgeRatingSchema),
        appStoreState: Type.Optional(AppStoreVersionStateSchema),
        brazilAgeRating: Type.Optional(BrazilAgeRatingSchema),
        kidsAgeBand: Type.Optional(KidsAgeBandSchema),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        ageRatingDeclaration: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('ageRatingDeclarations') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        app: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        appInfoLocalizations: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(
                Type.Object({ id: Type.String(), type: Type.Literal('appInfoLocalizations') }),
              ),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        primaryCategory: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appCategories') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        primarySubcategoryOne: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appCategories') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        primarySubcategoryTwo: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appCategories') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        secondaryCategory: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appCategories') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        secondarySubcategoryOne: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appCategories') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        secondarySubcategoryTwo: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appCategories') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appInfos'),
  },
  { ref: 'AppInfo' },
)

export type AppInfo = Static<typeof AppInfoSchema>

export const AppInfoLocalizationSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        locale: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        privacyPolicyText: Type.Optional(Type.String()),
        privacyPolicyUrl: Type.Optional(Type.String()),
        subtitle: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        appInfo: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('appInfos') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appInfoLocalizations'),
  },
  { ref: 'AppInfoLocalization' },
)

export type AppInfoLocalization = Static<typeof AppInfoLocalizationSchema>

export const AppInfoLocalizationCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({
        locale: Type.String(),
        name: Type.Optional(Type.String()),
        privacyPolicyText: Type.Optional(Type.String()),
        privacyPolicyUrl: Type.Optional(Type.String()),
        subtitle: Type.Optional(Type.String()),
      }),
      relationships: Type.Object({
        appInfo: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('appInfos') }),
        }),
      }),
      type: Type.Literal('appInfoLocalizations'),
    }),
  },
  { ref: 'AppInfoLocalizationCreateRequest' },
)

export type AppInfoLocalizationCreateRequest = Static<typeof AppInfoLocalizationCreateRequestSchema>

export const AppInfoLocalizationResponseSchema = Type.Object(
  { data: AppInfoLocalizationSchema, links: DocumentLinksSchema },
  { ref: 'AppInfoLocalizationResponse' },
)

export type AppInfoLocalizationResponse = Static<typeof AppInfoLocalizationResponseSchema>

export const AppInfoLocalizationUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          name: Type.Optional(Type.String()),
          privacyPolicyText: Type.Optional(Type.String()),
          privacyPolicyUrl: Type.Optional(Type.String()),
          subtitle: Type.Optional(Type.String()),
        }),
      ),
      id: Type.String(),
      type: Type.Literal('appInfoLocalizations'),
    }),
  },
  { ref: 'AppInfoLocalizationUpdateRequest' },
)

export type AppInfoLocalizationUpdateRequest = Static<typeof AppInfoLocalizationUpdateRequestSchema>

export const AppInfoLocalizationsResponseSchema = Type.Object(
  {
    data: Type.Array(AppInfoLocalizationSchema),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppInfoLocalizationsResponse' },
)

export type AppInfoLocalizationsResponse = Static<typeof AppInfoLocalizationsResponseSchema>

export const AppInfoResponseSchema = Type.Object(
  {
    data: AppInfoSchema,
    included: Type.Optional(
      Type.Array(
        Type.Union([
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
  { ref: 'AppInfoResponse' },
)

export type AppInfoResponse = Static<typeof AppInfoResponseSchema>

export const AppInfoUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      id: Type.String(),
      relationships: Type.Optional(
        Type.Object({
          primaryCategory: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Object({ id: Type.String(), type: Type.Literal('appCategories') }),
              ),
            }),
          ),
          primarySubcategoryOne: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Object({ id: Type.String(), type: Type.Literal('appCategories') }),
              ),
            }),
          ),
          primarySubcategoryTwo: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Object({ id: Type.String(), type: Type.Literal('appCategories') }),
              ),
            }),
          ),
          secondaryCategory: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Object({ id: Type.String(), type: Type.Literal('appCategories') }),
              ),
            }),
          ),
          secondarySubcategoryOne: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Object({ id: Type.String(), type: Type.Literal('appCategories') }),
              ),
            }),
          ),
          secondarySubcategoryTwo: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Object({ id: Type.String(), type: Type.Literal('appCategories') }),
              ),
            }),
          ),
        }),
      ),
      type: Type.Literal('appInfos'),
    }),
  },
  { ref: 'AppInfoUpdateRequest' },
)

export type AppInfoUpdateRequest = Static<typeof AppInfoUpdateRequestSchema>

export const AppInfosResponseSchema = Type.Object(
  {
    data: Type.Array(AppInfoSchema),
    included: Type.Optional(
      Type.Array(
        Type.Union([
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
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppInfosResponse' },
)

export type AppInfosResponse = Static<typeof AppInfosResponseSchema>

export const AppMediaStateErrorSchema = Type.Object(
  { code: Type.Optional(Type.String()), description: Type.Optional(Type.String()) },
  { ref: 'AppMediaStateError' },
)

export type AppMediaStateError = Static<typeof AppMediaStateErrorSchema>

export const AppMediaAssetStateSchema = Type.Object(
  {
    errors: Type.Optional(Type.Array(AppMediaStateErrorSchema)),
    state: Type.Optional(
      Type.Union([
        Type.Literal('AWAITING_UPLOAD'),
        Type.Literal('UPLOAD_COMPLETE'),
        Type.Literal('COMPLETE'),
        Type.Literal('FAILED'),
      ]),
    ),
    warnings: Type.Optional(Type.Array(AppMediaStateErrorSchema)),
  },
  { ref: 'AppMediaAssetState' },
)

export type AppMediaAssetState = Static<typeof AppMediaAssetStateSchema>

export const AppPreOrderSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        appReleaseDate: Type.Optional(Type.String({ format: 'date' })),
        preOrderAvailableDate: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        app: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appPreOrders'),
  },
  { ref: 'AppPreOrder' },
)

export type AppPreOrder = Static<typeof AppPreOrderSchema>

export const AppPreOrderCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({ appReleaseDate: Type.Optional(Type.String({ format: 'date' })) }),
      ),
      relationships: Type.Object({
        app: Type.Object({ data: Type.Object({ id: Type.String(), type: Type.Literal('apps') }) }),
      }),
      type: Type.Literal('appPreOrders'),
    }),
  },
  { ref: 'AppPreOrderCreateRequest' },
)

export type AppPreOrderCreateRequest = Static<typeof AppPreOrderCreateRequestSchema>

export const AppPreOrderResponseSchema = Type.Object(
  { data: AppPreOrderSchema, links: DocumentLinksSchema },
  { ref: 'AppPreOrderResponse' },
)

export type AppPreOrderResponse = Static<typeof AppPreOrderResponseSchema>

export const AppPreOrderUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({ appReleaseDate: Type.Optional(Type.String({ format: 'date' })) }),
      ),
      id: Type.String(),
      type: Type.Literal('appPreOrders'),
    }),
  },
  { ref: 'AppPreOrderUpdateRequest' },
)

export type AppPreOrderUpdateRequest = Static<typeof AppPreOrderUpdateRequestSchema>

export const ImageAssetSchema = Type.Object(
  {
    height: Type.Optional(Type.Integer()),
    templateUrl: Type.Optional(Type.String()),
    width: Type.Optional(Type.Integer()),
  },
  { ref: 'ImageAsset' },
)

export type ImageAsset = Static<typeof ImageAssetSchema>

export const UploadOperationHeaderSchema = Type.Object(
  { name: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'UploadOperationHeader' },
)

export type UploadOperationHeader = Static<typeof UploadOperationHeaderSchema>

export const UploadOperationSchema = Type.Object(
  {
    length: Type.Optional(Type.Integer()),
    method: Type.Optional(Type.String()),
    offset: Type.Optional(Type.Integer()),
    requestHeaders: Type.Optional(Type.Array(UploadOperationHeaderSchema)),
    url: Type.Optional(Type.String()),
  },
  { ref: 'UploadOperation' },
)

export type UploadOperation = Static<typeof UploadOperationSchema>

export const AppPreviewSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        assetDeliveryState: Type.Optional(AppMediaAssetStateSchema),
        fileName: Type.Optional(Type.String()),
        fileSize: Type.Optional(Type.Integer()),
        mimeType: Type.Optional(Type.String()),
        previewFrameTimeCode: Type.Optional(Type.String()),
        previewImage: Type.Optional(ImageAssetSchema),
        sourceFileChecksum: Type.Optional(Type.String()),
        uploadOperations: Type.Optional(Type.Array(UploadOperationSchema)),
        videoUrl: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        appPreviewSet: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appPreviewSets') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appPreviews'),
  },
  { ref: 'AppPreview' },
)

export type AppPreview = Static<typeof AppPreviewSchema>

export const AppPreviewCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({
        fileName: Type.String(),
        fileSize: Type.Integer(),
        mimeType: Type.Optional(Type.String()),
        previewFrameTimeCode: Type.Optional(Type.String()),
      }),
      relationships: Type.Object({
        appPreviewSet: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('appPreviewSets') }),
        }),
      }),
      type: Type.Literal('appPreviews'),
    }),
  },
  { ref: 'AppPreviewCreateRequest' },
)

export type AppPreviewCreateRequest = Static<typeof AppPreviewCreateRequestSchema>

export const AppPreviewResponseSchema = Type.Object(
  { data: AppPreviewSchema, links: DocumentLinksSchema },
  { ref: 'AppPreviewResponse' },
)

export type AppPreviewResponse = Static<typeof AppPreviewResponseSchema>

export const PreviewTypeSchema = Type.Union(
  [
    Type.Literal('IPHONE_65'),
    Type.Literal('IPHONE_58'),
    Type.Literal('IPHONE_55'),
    Type.Literal('IPHONE_47'),
    Type.Literal('IPHONE_40'),
    Type.Literal('IPHONE_35'),
    Type.Literal('IPAD_PRO_3GEN_129'),
    Type.Literal('IPAD_PRO_3GEN_11'),
    Type.Literal('IPAD_PRO_129'),
    Type.Literal('IPAD_105'),
    Type.Literal('IPAD_97'),
    Type.Literal('DESKTOP'),
    Type.Literal('WATCH_SERIES_4'),
    Type.Literal('WATCH_SERIES_3'),
    Type.Literal('APPLE_TV'),
  ],
  { ref: 'PreviewType' },
)

export type PreviewType = Static<typeof PreviewTypeSchema>

export const AppPreviewSetSchema = Type.Object(
  {
    attributes: Type.Optional(Type.Object({ previewType: Type.Optional(PreviewTypeSchema) })),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        appPreviews: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('appPreviews') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        appStoreVersionLocalization: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.String(),
                type: Type.Literal('appStoreVersionLocalizations'),
              }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appPreviewSets'),
  },
  { ref: 'AppPreviewSet' },
)

export type AppPreviewSet = Static<typeof AppPreviewSetSchema>

export const AppPreviewSetAppPreviewsLinkagesRequestSchema = Type.Object(
  { data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('appPreviews') })) },
  { ref: 'AppPreviewSetAppPreviewsLinkagesRequest' },
)

export type AppPreviewSetAppPreviewsLinkagesRequest = Static<
  typeof AppPreviewSetAppPreviewsLinkagesRequestSchema
>

export const AppPreviewSetAppPreviewsLinkagesResponseSchema = Type.Object(
  {
    data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('appPreviews') })),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppPreviewSetAppPreviewsLinkagesResponse' },
)

export type AppPreviewSetAppPreviewsLinkagesResponse = Static<
  typeof AppPreviewSetAppPreviewsLinkagesResponseSchema
>

export const AppPreviewSetCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({ previewType: PreviewTypeSchema }),
      relationships: Type.Object({
        appStoreVersionLocalization: Type.Object({
          data: Type.Object({
            id: Type.String(),
            type: Type.Literal('appStoreVersionLocalizations'),
          }),
        }),
      }),
      type: Type.Literal('appPreviewSets'),
    }),
  },
  { ref: 'AppPreviewSetCreateRequest' },
)

export type AppPreviewSetCreateRequest = Static<typeof AppPreviewSetCreateRequestSchema>

export const AppPreviewSetResponseSchema = Type.Object(
  {
    data: AppPreviewSetSchema,
    included: Type.Optional(Type.Array(AppPreviewSchema)),
    links: DocumentLinksSchema,
  },
  { ref: 'AppPreviewSetResponse' },
)

export type AppPreviewSetResponse = Static<typeof AppPreviewSetResponseSchema>

export const AppPreviewSetsResponseSchema = Type.Object(
  {
    data: Type.Array(AppPreviewSetSchema),
    included: Type.Optional(Type.Array(AppPreviewSchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppPreviewSetsResponse' },
)

export type AppPreviewSetsResponse = Static<typeof AppPreviewSetsResponseSchema>

export const AppPreviewUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          previewFrameTimeCode: Type.Optional(Type.String()),
          sourceFileChecksum: Type.Optional(Type.String()),
          uploaded: Type.Optional(Type.Boolean()),
        }),
      ),
      id: Type.String(),
      type: Type.Literal('appPreviews'),
    }),
  },
  { ref: 'AppPreviewUpdateRequest' },
)

export type AppPreviewUpdateRequest = Static<typeof AppPreviewUpdateRequestSchema>

export const AppPreviewsResponseSchema = Type.Object(
  {
    data: Type.Array(AppPreviewSchema),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppPreviewsResponse' },
)

export type AppPreviewsResponse = Static<typeof AppPreviewsResponseSchema>

export const AppPriceSchema = Type.Object(
  {
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        app: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        priceTier: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appPriceTiers') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appPrices'),
  },
  { ref: 'AppPrice' },
)

export type AppPrice = Static<typeof AppPriceSchema>

export const AppPricePointSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        customerPrice: Type.Optional(Type.String()),
        proceeds: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        priceTier: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appPriceTiers') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        territory: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('territories') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appPricePoints'),
  },
  { ref: 'AppPricePoint' },
)

export type AppPricePoint = Static<typeof AppPricePointSchema>

export const TerritorySchema = Type.Object(
  {
    attributes: Type.Optional(Type.Object({ currency: Type.Optional(Type.String()) })),
    id: Type.String(),
    links: ResourceLinksSchema,
    type: Type.Literal('territories'),
  },
  { ref: 'Territory' },
)

export type Territory = Static<typeof TerritorySchema>

export const AppPricePointResponseSchema = Type.Object(
  {
    data: AppPricePointSchema,
    included: Type.Optional(Type.Array(TerritorySchema)),
    links: DocumentLinksSchema,
  },
  { ref: 'AppPricePointResponse' },
)

export type AppPricePointResponse = Static<typeof AppPricePointResponseSchema>

export const AppPricePointsResponseSchema = Type.Object(
  {
    data: Type.Array(AppPricePointSchema),
    included: Type.Optional(Type.Array(TerritorySchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppPricePointsResponse' },
)

export type AppPricePointsResponse = Static<typeof AppPricePointsResponseSchema>

export const AppPriceResponseSchema = Type.Object(
  { data: AppPriceSchema, links: DocumentLinksSchema },
  { ref: 'AppPriceResponse' },
)

export type AppPriceResponse = Static<typeof AppPriceResponseSchema>

export const AppPriceTierSchema = Type.Object(
  {
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        pricePoints: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('appPricePoints') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: Type.Literal('appPriceTiers'),
  },
  { ref: 'AppPriceTier' },
)

export type AppPriceTier = Static<typeof AppPriceTierSchema>

export const AppPriceTierResponseSchema = Type.Object(
  {
    data: AppPriceTierSchema,
    included: Type.Optional(Type.Array(AppPricePointSchema)),
    links: DocumentLinksSchema,
  },
  { ref: 'AppPriceTierResponse' },
)

export type AppPriceTierResponse = Static<typeof AppPriceTierResponseSchema>

export const AppPriceTiersResponseSchema = Type.Object(
  {
    data: Type.Array(AppPriceTierSchema),
    included: Type.Optional(Type.Array(AppPricePointSchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppPriceTiersResponse' },
)

export type AppPriceTiersResponse = Static<typeof AppPriceTiersResponseSchema>

export const AppPricesResponseSchema = Type.Object(
  {
    data: Type.Array(AppPriceSchema),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppPricesResponse' },
)

export type AppPricesResponse = Static<typeof AppPricesResponseSchema>

export const BetaGroupSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        feedbackEnabled: Type.Optional(Type.Boolean()),
        isInternalGroup: Type.Optional(Type.Boolean()),
        name: Type.Optional(Type.String()),
        publicLink: Type.Optional(Type.String()),
        publicLinkEnabled: Type.Optional(Type.Boolean()),
        publicLinkId: Type.Optional(Type.String()),
        publicLinkLimit: Type.Optional(Type.Integer()),
        publicLinkLimitEnabled: Type.Optional(Type.Boolean()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        app: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        betaTesters: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('betaTesters') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        builds: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('builds') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: Type.Literal('betaGroups'),
  },
  { ref: 'BetaGroup' },
)

export type BetaGroup = Static<typeof BetaGroupSchema>

export const AppStoreVersionSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        appStoreState: Type.Optional(AppStoreVersionStateSchema),
        copyright: Type.Optional(Type.String()),
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        downloadable: Type.Optional(Type.Boolean()),
        earliestReleaseDate: Type.Optional(Type.String({ format: 'date-time' })),
        platform: Type.Optional(PlatformSchema),
        releaseType: Type.Optional(
          Type.Union([
            Type.Literal('MANUAL'),
            Type.Literal('AFTER_APPROVAL'),
            Type.Literal('SCHEDULED'),
          ]),
        ),
        usesIdfa: Type.Optional(Type.Boolean()),
        versionString: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        ageRatingDeclaration: Type.Optional(
          Type.Object(
            {
              data: Type.Optional(
                Type.Object({ id: Type.String(), type: Type.Literal('ageRatingDeclarations') }),
              ),
              links: Type.Optional(
                Type.Object({
                  related: Type.Optional(Type.String()),
                  self: Type.Optional(Type.String()),
                }),
              ),
            },
            { deprecated: true },
          ),
        ),
        app: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        appStoreReviewDetail: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appStoreReviewDetails') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        appStoreVersionLocalizations: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  type: Type.Literal('appStoreVersionLocalizations'),
                }),
              ),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        appStoreVersionPhasedRelease: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.String(),
                type: Type.Literal('appStoreVersionPhasedReleases'),
              }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        appStoreVersionSubmission: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appStoreVersionSubmissions') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        build: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('builds') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        idfaDeclaration: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('idfaDeclarations') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        routingAppCoverage: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('routingAppCoverages') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appStoreVersions'),
  },
  { ref: 'AppStoreVersion' },
)

export type AppStoreVersion = Static<typeof AppStoreVersionSchema>

export const PrereleaseVersionSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        platform: Type.Optional(PlatformSchema),
        version: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        app: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        builds: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('builds') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: Type.Literal('preReleaseVersions'),
  },
  { ref: 'PrereleaseVersion' },
)

export type PrereleaseVersion = Static<typeof PrereleaseVersionSchema>

export const BetaAppLocalizationSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        description: Type.Optional(Type.String()),
        feedbackEmail: Type.Optional(Type.String()),
        locale: Type.Optional(Type.String()),
        marketingUrl: Type.Optional(Type.String()),
        privacyPolicyUrl: Type.Optional(Type.String()),
        tvOsPrivacyPolicy: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        app: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('betaAppLocalizations'),
  },
  { ref: 'BetaAppLocalization' },
)

export type BetaAppLocalization = Static<typeof BetaAppLocalizationSchema>

export const BuildSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        expirationDate: Type.Optional(Type.String({ format: 'date-time' })),
        expired: Type.Optional(Type.Boolean()),
        iconAssetToken: Type.Optional(ImageAssetSchema),
        minOsVersion: Type.Optional(Type.String()),
        processingState: Type.Optional(
          Type.Union([
            Type.Literal('PROCESSING'),
            Type.Literal('FAILED'),
            Type.Literal('INVALID'),
            Type.Literal('VALID'),
          ]),
        ),
        uploadedDate: Type.Optional(Type.String({ format: 'date-time' })),
        usesNonExemptEncryption: Type.Optional(Type.Boolean()),
        version: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        app: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        appEncryptionDeclaration: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appEncryptionDeclarations') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        appStoreVersion: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appStoreVersions') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        betaAppReviewSubmission: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('betaAppReviewSubmissions') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        betaBuildLocalizations: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(
                Type.Object({ id: Type.String(), type: Type.Literal('betaBuildLocalizations') }),
              ),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        buildBetaDetail: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('buildBetaDetails') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        icons: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('buildIcons') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        individualTesters: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('betaTesters') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        preReleaseVersion: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('preReleaseVersions') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('builds'),
  },
  { ref: 'Build' },
)

export type Build = Static<typeof BuildSchema>

export const BetaLicenseAgreementSchema = Type.Object(
  {
    attributes: Type.Optional(Type.Object({ agreementText: Type.Optional(Type.String()) })),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        app: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('betaLicenseAgreements'),
  },
  { ref: 'BetaLicenseAgreement' },
)

export type BetaLicenseAgreement = Static<typeof BetaLicenseAgreementSchema>

export const BetaAppReviewDetailSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        contactEmail: Type.Optional(Type.String()),
        contactFirstName: Type.Optional(Type.String()),
        contactLastName: Type.Optional(Type.String()),
        contactPhone: Type.Optional(Type.String()),
        demoAccountName: Type.Optional(Type.String()),
        demoAccountPassword: Type.Optional(Type.String()),
        demoAccountRequired: Type.Optional(Type.Boolean()),
        notes: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        app: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('betaAppReviewDetails'),
  },
  { ref: 'BetaAppReviewDetail' },
)

export type BetaAppReviewDetail = Static<typeof BetaAppReviewDetailSchema>

export const EndUserLicenseAgreementSchema = Type.Object(
  {
    attributes: Type.Optional(Type.Object({ agreementText: Type.Optional(Type.String()) })),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        app: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        territories: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('territories') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: Type.Literal('endUserLicenseAgreements'),
  },
  { ref: 'EndUserLicenseAgreement' },
)

export type EndUserLicenseAgreement = Static<typeof EndUserLicenseAgreementSchema>

export const InAppPurchaseSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        inAppPurchaseType: Type.Optional(
          Type.Union([
            Type.Literal('AUTOMATICALLY_RENEWABLE_SUBSCRIPTION'),
            Type.Literal('NON_CONSUMABLE'),
            Type.Literal('CONSUMABLE'),
            Type.Literal('NON_RENEWING_SUBSCRIPTION'),
            Type.Literal('FREE_SUBSCRIPTION'),
          ]),
        ),
        productId: Type.Optional(Type.String()),
        referenceName: Type.Optional(Type.String()),
        state: Type.Optional(
          Type.Union([
            Type.Literal('CREATED'),
            Type.Literal('DEVELOPER_SIGNED_OFF'),
            Type.Literal('DEVELOPER_ACTION_NEEDED'),
            Type.Literal('DELETION_IN_PROGRESS'),
            Type.Literal('APPROVED'),
            Type.Literal('DELETED'),
            Type.Literal('REMOVED_FROM_SALE'),
            Type.Literal('DEVELOPER_REMOVED_FROM_SALE'),
            Type.Literal('WAITING_FOR_UPLOAD'),
            Type.Literal('PROCESSING_CONTENT'),
            Type.Literal('REPLACED'),
            Type.Literal('REJECTED'),
            Type.Literal('WAITING_FOR_SCREENSHOT'),
            Type.Literal('PREPARE_FOR_SUBMISSION'),
            Type.Literal('MISSING_METADATA'),
            Type.Literal('READY_TO_SUBMIT'),
            Type.Literal('WAITING_FOR_REVIEW'),
            Type.Literal('IN_REVIEW'),
            Type.Literal('PENDING_DEVELOPER_RELEASE'),
          ]),
        ),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        apps: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: Type.Literal('inAppPurchases'),
  },
  { ref: 'InAppPurchase' },
)

export type InAppPurchase = Static<typeof InAppPurchaseSchema>

export const GameCenterEnabledVersionSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        iconAsset: Type.Optional(ImageAssetSchema),
        platform: Type.Optional(PlatformSchema),
        versionString: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        app: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        compatibleVersions: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(
                Type.Object({ id: Type.String(), type: Type.Literal('gameCenterEnabledVersions') }),
              ),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: Type.Literal('gameCenterEnabledVersions'),
  },
  { ref: 'GameCenterEnabledVersion' },
)

export type GameCenterEnabledVersion = Static<typeof GameCenterEnabledVersionSchema>

export const PerfPowerMetricSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        deviceType: Type.Optional(Type.String()),
        metricType: Type.Optional(
          Type.Union([
            Type.Literal('DISK'),
            Type.Literal('HANG'),
            Type.Literal('BATTERY'),
            Type.Literal('LAUNCH'),
            Type.Literal('MEMORY'),
            Type.Literal('ANIMATION'),
            Type.Literal('TERMINATION'),
          ]),
        ),
        platform: Type.Optional(Type.Literal('IOS')),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    type: Type.Literal('perfPowerMetrics'),
  },
  { ref: 'PerfPowerMetric' },
)

export type PerfPowerMetric = Static<typeof PerfPowerMetricSchema>

export const AppResponseSchema = Type.Object(
  {
    data: AppSchema,
    included: Type.Optional(
      Type.Array(
        Type.Union([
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
  { ref: 'AppResponse' },
)

export type AppResponse = Static<typeof AppResponseSchema>

export const AppScreenshotSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        assetDeliveryState: Type.Optional(AppMediaAssetStateSchema),
        assetToken: Type.Optional(Type.String()),
        assetType: Type.Optional(Type.String()),
        fileName: Type.Optional(Type.String()),
        fileSize: Type.Optional(Type.Integer()),
        imageAsset: Type.Optional(ImageAssetSchema),
        sourceFileChecksum: Type.Optional(Type.String()),
        uploadOperations: Type.Optional(Type.Array(UploadOperationSchema)),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        appScreenshotSet: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appScreenshotSets') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appScreenshots'),
  },
  { ref: 'AppScreenshot' },
)

export type AppScreenshot = Static<typeof AppScreenshotSchema>

export const AppScreenshotCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({ fileName: Type.String(), fileSize: Type.Integer() }),
      relationships: Type.Object({
        appScreenshotSet: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('appScreenshotSets') }),
        }),
      }),
      type: Type.Literal('appScreenshots'),
    }),
  },
  { ref: 'AppScreenshotCreateRequest' },
)

export type AppScreenshotCreateRequest = Static<typeof AppScreenshotCreateRequestSchema>

export const AppScreenshotResponseSchema = Type.Object(
  { data: AppScreenshotSchema, links: DocumentLinksSchema },
  { ref: 'AppScreenshotResponse' },
)

export type AppScreenshotResponse = Static<typeof AppScreenshotResponseSchema>

export const ScreenshotDisplayTypeSchema = Type.Union(
  [
    Type.Literal('APP_IPHONE_65'),
    Type.Literal('APP_IPHONE_58'),
    Type.Literal('APP_IPHONE_55'),
    Type.Literal('APP_IPHONE_47'),
    Type.Literal('APP_IPHONE_40'),
    Type.Literal('APP_IPHONE_35'),
    Type.Literal('APP_IPAD_PRO_3GEN_129'),
    Type.Literal('APP_IPAD_PRO_3GEN_11'),
    Type.Literal('APP_IPAD_PRO_129'),
    Type.Literal('APP_IPAD_105'),
    Type.Literal('APP_IPAD_97'),
    Type.Literal('APP_DESKTOP'),
    Type.Literal('APP_WATCH_SERIES_4'),
    Type.Literal('APP_WATCH_SERIES_3'),
    Type.Literal('APP_APPLE_TV'),
    Type.Literal('IMESSAGE_APP_IPHONE_65'),
    Type.Literal('IMESSAGE_APP_IPHONE_58'),
    Type.Literal('IMESSAGE_APP_IPHONE_55'),
    Type.Literal('IMESSAGE_APP_IPHONE_47'),
    Type.Literal('IMESSAGE_APP_IPHONE_40'),
    Type.Literal('IMESSAGE_APP_IPAD_PRO_3GEN_129'),
    Type.Literal('IMESSAGE_APP_IPAD_PRO_3GEN_11'),
    Type.Literal('IMESSAGE_APP_IPAD_PRO_129'),
    Type.Literal('IMESSAGE_APP_IPAD_105'),
    Type.Literal('IMESSAGE_APP_IPAD_97'),
  ],
  { ref: 'ScreenshotDisplayType' },
)

export type ScreenshotDisplayType = Static<typeof ScreenshotDisplayTypeSchema>

export const AppScreenshotSetSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({ screenshotDisplayType: Type.Optional(ScreenshotDisplayTypeSchema) }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        appScreenshots: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('appScreenshots') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        appStoreVersionLocalization: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({
                id: Type.String(),
                type: Type.Literal('appStoreVersionLocalizations'),
              }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appScreenshotSets'),
  },
  { ref: 'AppScreenshotSet' },
)

export type AppScreenshotSet = Static<typeof AppScreenshotSetSchema>

export const AppScreenshotSetAppScreenshotsLinkagesRequestSchema = Type.Object(
  { data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('appScreenshots') })) },
  { ref: 'AppScreenshotSetAppScreenshotsLinkagesRequest' },
)

export type AppScreenshotSetAppScreenshotsLinkagesRequest = Static<
  typeof AppScreenshotSetAppScreenshotsLinkagesRequestSchema
>

export const AppScreenshotSetAppScreenshotsLinkagesResponseSchema = Type.Object(
  {
    data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('appScreenshots') })),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppScreenshotSetAppScreenshotsLinkagesResponse' },
)

export type AppScreenshotSetAppScreenshotsLinkagesResponse = Static<
  typeof AppScreenshotSetAppScreenshotsLinkagesResponseSchema
>

export const AppScreenshotSetCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({ screenshotDisplayType: ScreenshotDisplayTypeSchema }),
      relationships: Type.Object({
        appStoreVersionLocalization: Type.Object({
          data: Type.Object({
            id: Type.String(),
            type: Type.Literal('appStoreVersionLocalizations'),
          }),
        }),
      }),
      type: Type.Literal('appScreenshotSets'),
    }),
  },
  { ref: 'AppScreenshotSetCreateRequest' },
)

export type AppScreenshotSetCreateRequest = Static<typeof AppScreenshotSetCreateRequestSchema>

export const AppScreenshotSetResponseSchema = Type.Object(
  {
    data: AppScreenshotSetSchema,
    included: Type.Optional(Type.Array(AppScreenshotSchema)),
    links: DocumentLinksSchema,
  },
  { ref: 'AppScreenshotSetResponse' },
)

export type AppScreenshotSetResponse = Static<typeof AppScreenshotSetResponseSchema>

export const AppScreenshotSetsResponseSchema = Type.Object(
  {
    data: Type.Array(AppScreenshotSetSchema),
    included: Type.Optional(Type.Array(AppScreenshotSchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppScreenshotSetsResponse' },
)

export type AppScreenshotSetsResponse = Static<typeof AppScreenshotSetsResponseSchema>

export const AppScreenshotUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          sourceFileChecksum: Type.Optional(Type.String()),
          uploaded: Type.Optional(Type.Boolean()),
        }),
      ),
      id: Type.String(),
      type: Type.Literal('appScreenshots'),
    }),
  },
  { ref: 'AppScreenshotUpdateRequest' },
)

export type AppScreenshotUpdateRequest = Static<typeof AppScreenshotUpdateRequestSchema>

export const AppScreenshotsResponseSchema = Type.Object(
  {
    data: Type.Array(AppScreenshotSchema),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppScreenshotsResponse' },
)

export type AppScreenshotsResponse = Static<typeof AppScreenshotsResponseSchema>

export const AppStoreReviewAttachmentSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        assetDeliveryState: Type.Optional(AppMediaAssetStateSchema),
        fileName: Type.Optional(Type.String()),
        fileSize: Type.Optional(Type.Integer()),
        sourceFileChecksum: Type.Optional(Type.String()),
        uploadOperations: Type.Optional(Type.Array(UploadOperationSchema)),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        appStoreReviewDetail: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appStoreReviewDetails') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appStoreReviewAttachments'),
  },
  { ref: 'AppStoreReviewAttachment' },
)

export type AppStoreReviewAttachment = Static<typeof AppStoreReviewAttachmentSchema>

export const AppStoreReviewAttachmentCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({ fileName: Type.String(), fileSize: Type.Integer() }),
      relationships: Type.Object({
        appStoreReviewDetail: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('appStoreReviewDetails') }),
        }),
      }),
      type: Type.Literal('appStoreReviewAttachments'),
    }),
  },
  { ref: 'AppStoreReviewAttachmentCreateRequest' },
)

export type AppStoreReviewAttachmentCreateRequest = Static<
  typeof AppStoreReviewAttachmentCreateRequestSchema
>

export const AppStoreReviewAttachmentResponseSchema = Type.Object(
  { data: AppStoreReviewAttachmentSchema, links: DocumentLinksSchema },
  { ref: 'AppStoreReviewAttachmentResponse' },
)

export type AppStoreReviewAttachmentResponse = Static<typeof AppStoreReviewAttachmentResponseSchema>

export const AppStoreReviewAttachmentUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          sourceFileChecksum: Type.Optional(Type.String()),
          uploaded: Type.Optional(Type.Boolean()),
        }),
      ),
      id: Type.String(),
      type: Type.Literal('appStoreReviewAttachments'),
    }),
  },
  { ref: 'AppStoreReviewAttachmentUpdateRequest' },
)

export type AppStoreReviewAttachmentUpdateRequest = Static<
  typeof AppStoreReviewAttachmentUpdateRequestSchema
>

export const AppStoreReviewAttachmentsResponseSchema = Type.Object(
  {
    data: Type.Array(AppStoreReviewAttachmentSchema),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppStoreReviewAttachmentsResponse' },
)

export type AppStoreReviewAttachmentsResponse = Static<
  typeof AppStoreReviewAttachmentsResponseSchema
>

export const AppStoreReviewDetailSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        contactEmail: Type.Optional(Type.String()),
        contactFirstName: Type.Optional(Type.String()),
        contactLastName: Type.Optional(Type.String()),
        contactPhone: Type.Optional(Type.String()),
        demoAccountName: Type.Optional(Type.String()),
        demoAccountPassword: Type.Optional(Type.String()),
        demoAccountRequired: Type.Optional(Type.Boolean()),
        notes: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        appStoreReviewAttachments: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(
                Type.Object({ id: Type.String(), type: Type.Literal('appStoreReviewAttachments') }),
              ),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        appStoreVersion: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appStoreVersions') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appStoreReviewDetails'),
  },
  { ref: 'AppStoreReviewDetail' },
)

export type AppStoreReviewDetail = Static<typeof AppStoreReviewDetailSchema>

export const AppStoreReviewDetailCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          contactEmail: Type.Optional(Type.String()),
          contactFirstName: Type.Optional(Type.String()),
          contactLastName: Type.Optional(Type.String()),
          contactPhone: Type.Optional(Type.String()),
          demoAccountName: Type.Optional(Type.String()),
          demoAccountPassword: Type.Optional(Type.String()),
          demoAccountRequired: Type.Optional(Type.Boolean()),
          notes: Type.Optional(Type.String()),
        }),
      ),
      relationships: Type.Object({
        appStoreVersion: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('appStoreVersions') }),
        }),
      }),
      type: Type.Literal('appStoreReviewDetails'),
    }),
  },
  { ref: 'AppStoreReviewDetailCreateRequest' },
)

export type AppStoreReviewDetailCreateRequest = Static<
  typeof AppStoreReviewDetailCreateRequestSchema
>

export const AppStoreReviewDetailResponseSchema = Type.Object(
  {
    data: AppStoreReviewDetailSchema,
    included: Type.Optional(Type.Array(AppStoreReviewAttachmentSchema)),
    links: DocumentLinksSchema,
  },
  { ref: 'AppStoreReviewDetailResponse' },
)

export type AppStoreReviewDetailResponse = Static<typeof AppStoreReviewDetailResponseSchema>

export const AppStoreReviewDetailUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          contactEmail: Type.Optional(Type.String()),
          contactFirstName: Type.Optional(Type.String()),
          contactLastName: Type.Optional(Type.String()),
          contactPhone: Type.Optional(Type.String()),
          demoAccountName: Type.Optional(Type.String()),
          demoAccountPassword: Type.Optional(Type.String()),
          demoAccountRequired: Type.Optional(Type.Boolean()),
          notes: Type.Optional(Type.String()),
        }),
      ),
      id: Type.String(),
      type: Type.Literal('appStoreReviewDetails'),
    }),
  },
  { ref: 'AppStoreReviewDetailUpdateRequest' },
)

export type AppStoreReviewDetailUpdateRequest = Static<
  typeof AppStoreReviewDetailUpdateRequestSchema
>

export const AppStoreVersionBuildLinkageRequestSchema = Type.Object(
  { data: Type.Object({ id: Type.String(), type: Type.Literal('builds') }) },
  { ref: 'AppStoreVersionBuildLinkageRequest' },
)

export type AppStoreVersionBuildLinkageRequest = Static<
  typeof AppStoreVersionBuildLinkageRequestSchema
>

export const AppStoreVersionBuildLinkageResponseSchema = Type.Object(
  {
    data: Type.Object({ id: Type.String(), type: Type.Literal('builds') }),
    links: DocumentLinksSchema,
  },
  { ref: 'AppStoreVersionBuildLinkageResponse' },
)

export type AppStoreVersionBuildLinkageResponse = Static<
  typeof AppStoreVersionBuildLinkageResponseSchema
>

export const AppStoreVersionCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({
        copyright: Type.Optional(Type.String()),
        earliestReleaseDate: Type.Optional(Type.String({ format: 'date-time' })),
        platform: PlatformSchema,
        releaseType: Type.Optional(
          Type.Union([
            Type.Literal('MANUAL'),
            Type.Literal('AFTER_APPROVAL'),
            Type.Literal('SCHEDULED'),
          ]),
        ),
        usesIdfa: Type.Optional(Type.Boolean()),
        versionString: Type.String(),
      }),
      relationships: Type.Object({
        app: Type.Object({ data: Type.Object({ id: Type.String(), type: Type.Literal('apps') }) }),
        build: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('builds') })),
          }),
        ),
      }),
      type: Type.Literal('appStoreVersions'),
    }),
  },
  { ref: 'AppStoreVersionCreateRequest' },
)

export type AppStoreVersionCreateRequest = Static<typeof AppStoreVersionCreateRequestSchema>

export const AppStoreVersionLocalizationSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        description: Type.Optional(Type.String()),
        keywords: Type.Optional(Type.String()),
        locale: Type.Optional(Type.String()),
        marketingUrl: Type.Optional(Type.String({ format: 'uri' })),
        promotionalText: Type.Optional(Type.String()),
        supportUrl: Type.Optional(Type.String({ format: 'uri' })),
        whatsNew: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        appPreviewSets: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('appPreviewSets') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        appScreenshotSets: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(
                Type.Object({ id: Type.String(), type: Type.Literal('appScreenshotSets') }),
              ),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        appStoreVersion: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appStoreVersions') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appStoreVersionLocalizations'),
  },
  { ref: 'AppStoreVersionLocalization' },
)

export type AppStoreVersionLocalization = Static<typeof AppStoreVersionLocalizationSchema>

export const AppStoreVersionLocalizationCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({
        description: Type.Optional(Type.String()),
        keywords: Type.Optional(Type.String()),
        locale: Type.String(),
        marketingUrl: Type.Optional(Type.String({ format: 'uri' })),
        promotionalText: Type.Optional(Type.String()),
        supportUrl: Type.Optional(Type.String({ format: 'uri' })),
        whatsNew: Type.Optional(Type.String()),
      }),
      relationships: Type.Object({
        appStoreVersion: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('appStoreVersions') }),
        }),
      }),
      type: Type.Literal('appStoreVersionLocalizations'),
    }),
  },
  { ref: 'AppStoreVersionLocalizationCreateRequest' },
)

export type AppStoreVersionLocalizationCreateRequest = Static<
  typeof AppStoreVersionLocalizationCreateRequestSchema
>

export const AppStoreVersionLocalizationResponseSchema = Type.Object(
  {
    data: AppStoreVersionLocalizationSchema,
    included: Type.Optional(Type.Array(Type.Union([AppScreenshotSetSchema, AppPreviewSetSchema]))),
    links: DocumentLinksSchema,
  },
  { ref: 'AppStoreVersionLocalizationResponse' },
)

export type AppStoreVersionLocalizationResponse = Static<
  typeof AppStoreVersionLocalizationResponseSchema
>

export const AppStoreVersionLocalizationUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          description: Type.Optional(Type.String()),
          keywords: Type.Optional(Type.String()),
          marketingUrl: Type.Optional(Type.String({ format: 'uri' })),
          promotionalText: Type.Optional(Type.String()),
          supportUrl: Type.Optional(Type.String({ format: 'uri' })),
          whatsNew: Type.Optional(Type.String()),
        }),
      ),
      id: Type.String(),
      type: Type.Literal('appStoreVersionLocalizations'),
    }),
  },
  { ref: 'AppStoreVersionLocalizationUpdateRequest' },
)

export type AppStoreVersionLocalizationUpdateRequest = Static<
  typeof AppStoreVersionLocalizationUpdateRequestSchema
>

export const AppStoreVersionLocalizationsResponseSchema = Type.Object(
  {
    data: Type.Array(AppStoreVersionLocalizationSchema),
    included: Type.Optional(Type.Array(Type.Union([AppScreenshotSetSchema, AppPreviewSetSchema]))),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppStoreVersionLocalizationsResponse' },
)

export type AppStoreVersionLocalizationsResponse = Static<
  typeof AppStoreVersionLocalizationsResponseSchema
>

export const PhasedReleaseStateSchema = Type.Union(
  [
    Type.Literal('INACTIVE'),
    Type.Literal('ACTIVE'),
    Type.Literal('PAUSED'),
    Type.Literal('COMPLETE'),
  ],
  { ref: 'PhasedReleaseState' },
)

export type PhasedReleaseState = Static<typeof PhasedReleaseStateSchema>

export const AppStoreVersionPhasedReleaseSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        currentDayNumber: Type.Optional(Type.Integer()),
        phasedReleaseState: Type.Optional(PhasedReleaseStateSchema),
        startDate: Type.Optional(Type.String({ format: 'date-time' })),
        totalPauseDuration: Type.Optional(Type.Integer()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    type: Type.Literal('appStoreVersionPhasedReleases'),
  },
  { ref: 'AppStoreVersionPhasedRelease' },
)

export type AppStoreVersionPhasedRelease = Static<typeof AppStoreVersionPhasedReleaseSchema>

export const AppStoreVersionPhasedReleaseCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({ phasedReleaseState: Type.Optional(PhasedReleaseStateSchema) }),
      ),
      relationships: Type.Object({
        appStoreVersion: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('appStoreVersions') }),
        }),
      }),
      type: Type.Literal('appStoreVersionPhasedReleases'),
    }),
  },
  { ref: 'AppStoreVersionPhasedReleaseCreateRequest' },
)

export type AppStoreVersionPhasedReleaseCreateRequest = Static<
  typeof AppStoreVersionPhasedReleaseCreateRequestSchema
>

export const AppStoreVersionPhasedReleaseResponseSchema = Type.Object(
  { data: AppStoreVersionPhasedReleaseSchema, links: DocumentLinksSchema },
  { ref: 'AppStoreVersionPhasedReleaseResponse' },
)

export type AppStoreVersionPhasedReleaseResponse = Static<
  typeof AppStoreVersionPhasedReleaseResponseSchema
>

export const AppStoreVersionPhasedReleaseUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({ phasedReleaseState: Type.Optional(PhasedReleaseStateSchema) }),
      ),
      id: Type.String(),
      type: Type.Literal('appStoreVersionPhasedReleases'),
    }),
  },
  { ref: 'AppStoreVersionPhasedReleaseUpdateRequest' },
)

export type AppStoreVersionPhasedReleaseUpdateRequest = Static<
  typeof AppStoreVersionPhasedReleaseUpdateRequestSchema
>

export const RoutingAppCoverageSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        assetDeliveryState: Type.Optional(AppMediaAssetStateSchema),
        fileName: Type.Optional(Type.String()),
        fileSize: Type.Optional(Type.Integer()),
        sourceFileChecksum: Type.Optional(Type.String()),
        uploadOperations: Type.Optional(Type.Array(UploadOperationSchema)),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        appStoreVersion: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appStoreVersions') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('routingAppCoverages'),
  },
  { ref: 'RoutingAppCoverage' },
)

export type RoutingAppCoverage = Static<typeof RoutingAppCoverageSchema>

export const AppStoreVersionSubmissionSchema = Type.Object(
  {
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        appStoreVersion: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appStoreVersions') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('appStoreVersionSubmissions'),
  },
  { ref: 'AppStoreVersionSubmission' },
)

export type AppStoreVersionSubmission = Static<typeof AppStoreVersionSubmissionSchema>

export const IdfaDeclarationSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        attributesActionWithPreviousAd: Type.Optional(Type.Boolean()),
        attributesAppInstallationToPreviousAd: Type.Optional(Type.Boolean()),
        honorsLimitedAdTracking: Type.Optional(Type.Boolean()),
        servesAds: Type.Optional(Type.Boolean()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        appStoreVersion: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('appStoreVersions') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('idfaDeclarations'),
  },
  { ref: 'IdfaDeclaration' },
)

export type IdfaDeclaration = Static<typeof IdfaDeclarationSchema>

export const AppStoreVersionResponseSchema = Type.Object(
  {
    data: AppStoreVersionSchema,
    included: Type.Optional(
      Type.Array(
        Type.Union([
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
  { ref: 'AppStoreVersionResponse' },
)

export type AppStoreVersionResponse = Static<typeof AppStoreVersionResponseSchema>

export const AppStoreVersionSubmissionCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      relationships: Type.Object({
        appStoreVersion: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('appStoreVersions') }),
        }),
      }),
      type: Type.Literal('appStoreVersionSubmissions'),
    }),
  },
  { ref: 'AppStoreVersionSubmissionCreateRequest' },
)

export type AppStoreVersionSubmissionCreateRequest = Static<
  typeof AppStoreVersionSubmissionCreateRequestSchema
>

export const AppStoreVersionSubmissionResponseSchema = Type.Object(
  { data: AppStoreVersionSubmissionSchema, links: DocumentLinksSchema },
  { ref: 'AppStoreVersionSubmissionResponse' },
)

export type AppStoreVersionSubmissionResponse = Static<
  typeof AppStoreVersionSubmissionResponseSchema
>

export const AppStoreVersionUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          copyright: Type.Optional(Type.String()),
          downloadable: Type.Optional(Type.Boolean()),
          earliestReleaseDate: Type.Optional(Type.String({ format: 'date-time' })),
          releaseType: Type.Optional(
            Type.Union([
              Type.Literal('MANUAL'),
              Type.Literal('AFTER_APPROVAL'),
              Type.Literal('SCHEDULED'),
            ]),
          ),
          usesIdfa: Type.Optional(Type.Boolean()),
          versionString: Type.Optional(Type.String()),
        }),
      ),
      id: Type.String(),
      relationships: Type.Optional(
        Type.Object({
          build: Type.Optional(
            Type.Object({
              data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('builds') })),
            }),
          ),
        }),
      ),
      type: Type.Literal('appStoreVersions'),
    }),
  },
  { ref: 'AppStoreVersionUpdateRequest' },
)

export type AppStoreVersionUpdateRequest = Static<typeof AppStoreVersionUpdateRequestSchema>

export const AppStoreVersionsResponseSchema = Type.Object(
  {
    data: Type.Array(AppStoreVersionSchema),
    included: Type.Optional(
      Type.Array(
        Type.Union([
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
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppStoreVersionsResponse' },
)

export type AppStoreVersionsResponse = Static<typeof AppStoreVersionsResponseSchema>

export const AppUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          availableInNewTerritories: Type.Optional(Type.Boolean()),
          bundleId: Type.Optional(Type.String()),
          contentRightsDeclaration: Type.Optional(
            Type.Union([
              Type.Literal('DOES_NOT_USE_THIRD_PARTY_CONTENT'),
              Type.Literal('USES_THIRD_PARTY_CONTENT'),
            ]),
          ),
          primaryLocale: Type.Optional(Type.String()),
        }),
      ),
      id: Type.String(),
      relationships: Type.Optional(
        Type.Object({
          availableTerritories: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('territories') })),
              ),
            }),
          ),
          prices: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('appPrices') })),
              ),
            }),
          ),
        }),
      ),
      type: Type.Literal('apps'),
    }),
  },
  { ref: 'AppUpdateRequest' },
)

export type AppUpdateRequest = Static<typeof AppUpdateRequestSchema>

export const AppsResponseSchema = Type.Object(
  {
    data: Type.Array(AppSchema),
    included: Type.Optional(
      Type.Array(
        Type.Union([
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
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'AppsResponse' },
)

export type AppsResponse = Static<typeof AppsResponseSchema>

export const BetaAppLocalizationCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({
        description: Type.Optional(Type.String()),
        feedbackEmail: Type.Optional(Type.String()),
        locale: Type.String(),
        marketingUrl: Type.Optional(Type.String()),
        privacyPolicyUrl: Type.Optional(Type.String()),
        tvOsPrivacyPolicy: Type.Optional(Type.String()),
      }),
      relationships: Type.Object({
        app: Type.Object({ data: Type.Object({ id: Type.String(), type: Type.Literal('apps') }) }),
      }),
      type: Type.Literal('betaAppLocalizations'),
    }),
  },
  { ref: 'BetaAppLocalizationCreateRequest' },
)

export type BetaAppLocalizationCreateRequest = Static<typeof BetaAppLocalizationCreateRequestSchema>

export const BetaAppLocalizationResponseSchema = Type.Object(
  {
    data: BetaAppLocalizationSchema,
    included: Type.Optional(Type.Array(AppSchema)),
    links: DocumentLinksSchema,
  },
  { ref: 'BetaAppLocalizationResponse' },
)

export type BetaAppLocalizationResponse = Static<typeof BetaAppLocalizationResponseSchema>

export const BetaAppLocalizationUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          description: Type.Optional(Type.String()),
          feedbackEmail: Type.Optional(Type.String()),
          marketingUrl: Type.Optional(Type.String()),
          privacyPolicyUrl: Type.Optional(Type.String()),
          tvOsPrivacyPolicy: Type.Optional(Type.String()),
        }),
      ),
      id: Type.String(),
      type: Type.Literal('betaAppLocalizations'),
    }),
  },
  { ref: 'BetaAppLocalizationUpdateRequest' },
)

export type BetaAppLocalizationUpdateRequest = Static<typeof BetaAppLocalizationUpdateRequestSchema>

export const BetaAppLocalizationsResponseSchema = Type.Object(
  {
    data: Type.Array(BetaAppLocalizationSchema),
    included: Type.Optional(Type.Array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BetaAppLocalizationsResponse' },
)

export type BetaAppLocalizationsResponse = Static<typeof BetaAppLocalizationsResponseSchema>

export const BetaAppReviewDetailResponseSchema = Type.Object(
  {
    data: BetaAppReviewDetailSchema,
    included: Type.Optional(Type.Array(AppSchema)),
    links: DocumentLinksSchema,
  },
  { ref: 'BetaAppReviewDetailResponse' },
)

export type BetaAppReviewDetailResponse = Static<typeof BetaAppReviewDetailResponseSchema>

export const BetaAppReviewDetailUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          contactEmail: Type.Optional(Type.String()),
          contactFirstName: Type.Optional(Type.String()),
          contactLastName: Type.Optional(Type.String()),
          contactPhone: Type.Optional(Type.String()),
          demoAccountName: Type.Optional(Type.String()),
          demoAccountPassword: Type.Optional(Type.String()),
          demoAccountRequired: Type.Optional(Type.Boolean()),
          notes: Type.Optional(Type.String()),
        }),
      ),
      id: Type.String(),
      type: Type.Literal('betaAppReviewDetails'),
    }),
  },
  { ref: 'BetaAppReviewDetailUpdateRequest' },
)

export type BetaAppReviewDetailUpdateRequest = Static<typeof BetaAppReviewDetailUpdateRequestSchema>

export const BetaAppReviewDetailsResponseSchema = Type.Object(
  {
    data: Type.Array(BetaAppReviewDetailSchema),
    included: Type.Optional(Type.Array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BetaAppReviewDetailsResponse' },
)

export type BetaAppReviewDetailsResponse = Static<typeof BetaAppReviewDetailsResponseSchema>

export const BetaReviewStateSchema = Type.Union(
  [
    Type.Literal('WAITING_FOR_REVIEW'),
    Type.Literal('IN_REVIEW'),
    Type.Literal('REJECTED'),
    Type.Literal('APPROVED'),
  ],
  { ref: 'BetaReviewState' },
)

export type BetaReviewState = Static<typeof BetaReviewStateSchema>

export const BetaAppReviewSubmissionSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({ betaReviewState: Type.Optional(BetaReviewStateSchema) }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        build: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('builds') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('betaAppReviewSubmissions'),
  },
  { ref: 'BetaAppReviewSubmission' },
)

export type BetaAppReviewSubmission = Static<typeof BetaAppReviewSubmissionSchema>

export const BetaAppReviewSubmissionCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      relationships: Type.Object({
        build: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('builds') }),
        }),
      }),
      type: Type.Literal('betaAppReviewSubmissions'),
    }),
  },
  { ref: 'BetaAppReviewSubmissionCreateRequest' },
)

export type BetaAppReviewSubmissionCreateRequest = Static<
  typeof BetaAppReviewSubmissionCreateRequestSchema
>

export const BetaAppReviewSubmissionResponseSchema = Type.Object(
  {
    data: BetaAppReviewSubmissionSchema,
    included: Type.Optional(Type.Array(BuildSchema)),
    links: DocumentLinksSchema,
  },
  { ref: 'BetaAppReviewSubmissionResponse' },
)

export type BetaAppReviewSubmissionResponse = Static<typeof BetaAppReviewSubmissionResponseSchema>

export const BetaAppReviewSubmissionsResponseSchema = Type.Object(
  {
    data: Type.Array(BetaAppReviewSubmissionSchema),
    included: Type.Optional(Type.Array(BuildSchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BetaAppReviewSubmissionsResponse' },
)

export type BetaAppReviewSubmissionsResponse = Static<typeof BetaAppReviewSubmissionsResponseSchema>

export const BetaBuildLocalizationSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({ locale: Type.Optional(Type.String()), whatsNew: Type.Optional(Type.String()) }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        build: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('builds') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('betaBuildLocalizations'),
  },
  { ref: 'BetaBuildLocalization' },
)

export type BetaBuildLocalization = Static<typeof BetaBuildLocalizationSchema>

export const BetaBuildLocalizationCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({ locale: Type.String(), whatsNew: Type.Optional(Type.String()) }),
      relationships: Type.Object({
        build: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('builds') }),
        }),
      }),
      type: Type.Literal('betaBuildLocalizations'),
    }),
  },
  { ref: 'BetaBuildLocalizationCreateRequest' },
)

export type BetaBuildLocalizationCreateRequest = Static<
  typeof BetaBuildLocalizationCreateRequestSchema
>

export const BetaBuildLocalizationResponseSchema = Type.Object(
  {
    data: BetaBuildLocalizationSchema,
    included: Type.Optional(Type.Array(BuildSchema)),
    links: DocumentLinksSchema,
  },
  { ref: 'BetaBuildLocalizationResponse' },
)

export type BetaBuildLocalizationResponse = Static<typeof BetaBuildLocalizationResponseSchema>

export const BetaBuildLocalizationUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(Type.Object({ whatsNew: Type.Optional(Type.String()) })),
      id: Type.String(),
      type: Type.Literal('betaBuildLocalizations'),
    }),
  },
  { ref: 'BetaBuildLocalizationUpdateRequest' },
)

export type BetaBuildLocalizationUpdateRequest = Static<
  typeof BetaBuildLocalizationUpdateRequestSchema
>

export const BetaBuildLocalizationsResponseSchema = Type.Object(
  {
    data: Type.Array(BetaBuildLocalizationSchema),
    included: Type.Optional(Type.Array(BuildSchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BetaBuildLocalizationsResponse' },
)

export type BetaBuildLocalizationsResponse = Static<typeof BetaBuildLocalizationsResponseSchema>

export const BetaGroupBetaTestersLinkagesRequestSchema = Type.Object(
  { data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('betaTesters') })) },
  { ref: 'BetaGroupBetaTestersLinkagesRequest' },
)

export type BetaGroupBetaTestersLinkagesRequest = Static<
  typeof BetaGroupBetaTestersLinkagesRequestSchema
>

export const BetaGroupBetaTestersLinkagesResponseSchema = Type.Object(
  {
    data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('betaTesters') })),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BetaGroupBetaTestersLinkagesResponse' },
)

export type BetaGroupBetaTestersLinkagesResponse = Static<
  typeof BetaGroupBetaTestersLinkagesResponseSchema
>

export const BetaGroupBuildsLinkagesRequestSchema = Type.Object(
  { data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('builds') })) },
  { ref: 'BetaGroupBuildsLinkagesRequest' },
)

export type BetaGroupBuildsLinkagesRequest = Static<typeof BetaGroupBuildsLinkagesRequestSchema>

export const BetaGroupBuildsLinkagesResponseSchema = Type.Object(
  {
    data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('builds') })),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BetaGroupBuildsLinkagesResponse' },
)

export type BetaGroupBuildsLinkagesResponse = Static<typeof BetaGroupBuildsLinkagesResponseSchema>

export const BetaGroupCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({
        feedbackEnabled: Type.Optional(Type.Boolean()),
        name: Type.String(),
        publicLinkEnabled: Type.Optional(Type.Boolean()),
        publicLinkLimit: Type.Optional(Type.Integer()),
        publicLinkLimitEnabled: Type.Optional(Type.Boolean()),
      }),
      relationships: Type.Object({
        app: Type.Object({ data: Type.Object({ id: Type.String(), type: Type.Literal('apps') }) }),
        betaTesters: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('betaTesters') })),
            ),
          }),
        ),
        builds: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('builds') })),
            ),
          }),
        ),
      }),
      type: Type.Literal('betaGroups'),
    }),
  },
  { ref: 'BetaGroupCreateRequest' },
)

export type BetaGroupCreateRequest = Static<typeof BetaGroupCreateRequestSchema>

export const BetaInviteTypeSchema = Type.Union(
  [Type.Literal('EMAIL'), Type.Literal('PUBLIC_LINK')],
  { ref: 'BetaInviteType' },
)

export type BetaInviteType = Static<typeof BetaInviteTypeSchema>

export const BetaTesterSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        email: Type.Optional(Type.String({ format: 'email' })),
        firstName: Type.Optional(Type.String()),
        inviteType: Type.Optional(BetaInviteTypeSchema),
        lastName: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        apps: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        betaGroups: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('betaGroups') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        builds: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('builds') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: Type.Literal('betaTesters'),
  },
  { ref: 'BetaTester' },
)

export type BetaTester = Static<typeof BetaTesterSchema>

export const BetaGroupResponseSchema = Type.Object(
  {
    data: BetaGroupSchema,
    included: Type.Optional(Type.Array(Type.Union([AppSchema, BuildSchema, BetaTesterSchema]))),
    links: DocumentLinksSchema,
  },
  { ref: 'BetaGroupResponse' },
)

export type BetaGroupResponse = Static<typeof BetaGroupResponseSchema>

export const BetaGroupUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          feedbackEnabled: Type.Optional(Type.Boolean()),
          name: Type.Optional(Type.String()),
          publicLinkEnabled: Type.Optional(Type.Boolean()),
          publicLinkLimit: Type.Optional(Type.Integer()),
          publicLinkLimitEnabled: Type.Optional(Type.Boolean()),
        }),
      ),
      id: Type.String(),
      type: Type.Literal('betaGroups'),
    }),
  },
  { ref: 'BetaGroupUpdateRequest' },
)

export type BetaGroupUpdateRequest = Static<typeof BetaGroupUpdateRequestSchema>

export const BetaGroupsResponseSchema = Type.Object(
  {
    data: Type.Array(BetaGroupSchema),
    included: Type.Optional(Type.Array(Type.Union([AppSchema, BuildSchema, BetaTesterSchema]))),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BetaGroupsResponse' },
)

export type BetaGroupsResponse = Static<typeof BetaGroupsResponseSchema>

export const BetaLicenseAgreementResponseSchema = Type.Object(
  {
    data: BetaLicenseAgreementSchema,
    included: Type.Optional(Type.Array(AppSchema)),
    links: DocumentLinksSchema,
  },
  { ref: 'BetaLicenseAgreementResponse' },
)

export type BetaLicenseAgreementResponse = Static<typeof BetaLicenseAgreementResponseSchema>

export const BetaLicenseAgreementUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(Type.Object({ agreementText: Type.Optional(Type.String()) })),
      id: Type.String(),
      type: Type.Literal('betaLicenseAgreements'),
    }),
  },
  { ref: 'BetaLicenseAgreementUpdateRequest' },
)

export type BetaLicenseAgreementUpdateRequest = Static<
  typeof BetaLicenseAgreementUpdateRequestSchema
>

export const BetaLicenseAgreementsResponseSchema = Type.Object(
  {
    data: Type.Array(BetaLicenseAgreementSchema),
    included: Type.Optional(Type.Array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BetaLicenseAgreementsResponse' },
)

export type BetaLicenseAgreementsResponse = Static<typeof BetaLicenseAgreementsResponseSchema>

export const BetaTesterAppsLinkagesRequestSchema = Type.Object(
  { data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('apps') })) },
  { ref: 'BetaTesterAppsLinkagesRequest' },
)

export type BetaTesterAppsLinkagesRequest = Static<typeof BetaTesterAppsLinkagesRequestSchema>

export const BetaTesterAppsLinkagesResponseSchema = Type.Object(
  {
    data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BetaTesterAppsLinkagesResponse' },
)

export type BetaTesterAppsLinkagesResponse = Static<typeof BetaTesterAppsLinkagesResponseSchema>

export const BetaTesterBetaGroupsLinkagesRequestSchema = Type.Object(
  { data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('betaGroups') })) },
  { ref: 'BetaTesterBetaGroupsLinkagesRequest' },
)

export type BetaTesterBetaGroupsLinkagesRequest = Static<
  typeof BetaTesterBetaGroupsLinkagesRequestSchema
>

export const BetaTesterBetaGroupsLinkagesResponseSchema = Type.Object(
  {
    data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('betaGroups') })),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BetaTesterBetaGroupsLinkagesResponse' },
)

export type BetaTesterBetaGroupsLinkagesResponse = Static<
  typeof BetaTesterBetaGroupsLinkagesResponseSchema
>

export const BetaTesterBuildsLinkagesRequestSchema = Type.Object(
  { data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('builds') })) },
  { ref: 'BetaTesterBuildsLinkagesRequest' },
)

export type BetaTesterBuildsLinkagesRequest = Static<typeof BetaTesterBuildsLinkagesRequestSchema>

export const BetaTesterBuildsLinkagesResponseSchema = Type.Object(
  {
    data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('builds') })),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BetaTesterBuildsLinkagesResponse' },
)

export type BetaTesterBuildsLinkagesResponse = Static<typeof BetaTesterBuildsLinkagesResponseSchema>

export const BetaTesterCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({
        email: Type.String({ format: 'email' }),
        firstName: Type.Optional(Type.String()),
        lastName: Type.Optional(Type.String()),
      }),
      relationships: Type.Optional(
        Type.Object({
          betaGroups: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('betaGroups') })),
              ),
            }),
          ),
          builds: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('builds') })),
              ),
            }),
          ),
        }),
      ),
      type: Type.Literal('betaTesters'),
    }),
  },
  { ref: 'BetaTesterCreateRequest' },
)

export type BetaTesterCreateRequest = Static<typeof BetaTesterCreateRequestSchema>

export const BetaTesterInvitationSchema = Type.Object(
  { id: Type.String(), links: ResourceLinksSchema, type: Type.Literal('betaTesterInvitations') },
  { ref: 'BetaTesterInvitation' },
)

export type BetaTesterInvitation = Static<typeof BetaTesterInvitationSchema>

export const BetaTesterInvitationCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      relationships: Type.Object({
        app: Type.Object({ data: Type.Object({ id: Type.String(), type: Type.Literal('apps') }) }),
        betaTester: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('betaTesters') }),
        }),
      }),
      type: Type.Literal('betaTesterInvitations'),
    }),
  },
  { ref: 'BetaTesterInvitationCreateRequest' },
)

export type BetaTesterInvitationCreateRequest = Static<
  typeof BetaTesterInvitationCreateRequestSchema
>

export const BetaTesterInvitationResponseSchema = Type.Object(
  { data: BetaTesterInvitationSchema, links: DocumentLinksSchema },
  { ref: 'BetaTesterInvitationResponse' },
)

export type BetaTesterInvitationResponse = Static<typeof BetaTesterInvitationResponseSchema>

export const BetaTesterResponseSchema = Type.Object(
  {
    data: BetaTesterSchema,
    included: Type.Optional(Type.Array(Type.Union([AppSchema, BetaGroupSchema, BuildSchema]))),
    links: DocumentLinksSchema,
  },
  { ref: 'BetaTesterResponse' },
)

export type BetaTesterResponse = Static<typeof BetaTesterResponseSchema>

export const BetaTestersResponseSchema = Type.Object(
  {
    data: Type.Array(BetaTesterSchema),
    included: Type.Optional(Type.Array(Type.Union([AppSchema, BetaGroupSchema, BuildSchema]))),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BetaTestersResponse' },
)

export type BetaTestersResponse = Static<typeof BetaTestersResponseSchema>

export const BuildAppEncryptionDeclarationLinkageRequestSchema = Type.Object(
  { data: Type.Object({ id: Type.String(), type: Type.Literal('appEncryptionDeclarations') }) },
  { ref: 'BuildAppEncryptionDeclarationLinkageRequest' },
)

export type BuildAppEncryptionDeclarationLinkageRequest = Static<
  typeof BuildAppEncryptionDeclarationLinkageRequestSchema
>

export const BuildAppEncryptionDeclarationLinkageResponseSchema = Type.Object(
  {
    data: Type.Object({ id: Type.String(), type: Type.Literal('appEncryptionDeclarations') }),
    links: DocumentLinksSchema,
  },
  { ref: 'BuildAppEncryptionDeclarationLinkageResponse' },
)

export type BuildAppEncryptionDeclarationLinkageResponse = Static<
  typeof BuildAppEncryptionDeclarationLinkageResponseSchema
>

export const ExternalBetaStateSchema = Type.Union(
  [
    Type.Literal('PROCESSING'),
    Type.Literal('PROCESSING_EXCEPTION'),
    Type.Literal('MISSING_EXPORT_COMPLIANCE'),
    Type.Literal('READY_FOR_BETA_TESTING'),
    Type.Literal('IN_BETA_TESTING'),
    Type.Literal('EXPIRED'),
    Type.Literal('READY_FOR_BETA_SUBMISSION'),
    Type.Literal('IN_EXPORT_COMPLIANCE_REVIEW'),
    Type.Literal('WAITING_FOR_BETA_REVIEW'),
    Type.Literal('IN_BETA_REVIEW'),
    Type.Literal('BETA_REJECTED'),
    Type.Literal('BETA_APPROVED'),
  ],
  { ref: 'ExternalBetaState' },
)

export type ExternalBetaState = Static<typeof ExternalBetaStateSchema>

export const InternalBetaStateSchema = Type.Union(
  [
    Type.Literal('PROCESSING'),
    Type.Literal('PROCESSING_EXCEPTION'),
    Type.Literal('MISSING_EXPORT_COMPLIANCE'),
    Type.Literal('READY_FOR_BETA_TESTING'),
    Type.Literal('IN_BETA_TESTING'),
    Type.Literal('EXPIRED'),
    Type.Literal('IN_EXPORT_COMPLIANCE_REVIEW'),
  ],
  { ref: 'InternalBetaState' },
)

export type InternalBetaState = Static<typeof InternalBetaStateSchema>

export const BuildBetaDetailSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        autoNotifyEnabled: Type.Optional(Type.Boolean()),
        externalBuildState: Type.Optional(ExternalBetaStateSchema),
        internalBuildState: Type.Optional(InternalBetaStateSchema),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        build: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('builds') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Type.Literal('buildBetaDetails'),
  },
  { ref: 'BuildBetaDetail' },
)

export type BuildBetaDetail = Static<typeof BuildBetaDetailSchema>

export const BuildBetaDetailResponseSchema = Type.Object(
  {
    data: BuildBetaDetailSchema,
    included: Type.Optional(Type.Array(BuildSchema)),
    links: DocumentLinksSchema,
  },
  { ref: 'BuildBetaDetailResponse' },
)

export type BuildBetaDetailResponse = Static<typeof BuildBetaDetailResponseSchema>

export const BuildBetaDetailUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(Type.Object({ autoNotifyEnabled: Type.Optional(Type.Boolean()) })),
      id: Type.String(),
      type: Type.Literal('buildBetaDetails'),
    }),
  },
  { ref: 'BuildBetaDetailUpdateRequest' },
)

export type BuildBetaDetailUpdateRequest = Static<typeof BuildBetaDetailUpdateRequestSchema>

export const BuildBetaDetailsResponseSchema = Type.Object(
  {
    data: Type.Array(BuildBetaDetailSchema),
    included: Type.Optional(Type.Array(BuildSchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BuildBetaDetailsResponse' },
)

export type BuildBetaDetailsResponse = Static<typeof BuildBetaDetailsResponseSchema>

export const BuildBetaGroupsLinkagesRequestSchema = Type.Object(
  { data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('betaGroups') })) },
  { ref: 'BuildBetaGroupsLinkagesRequest' },
)

export type BuildBetaGroupsLinkagesRequest = Static<typeof BuildBetaGroupsLinkagesRequestSchema>

export const BuildBetaNotificationSchema = Type.Object(
  { id: Type.String(), links: ResourceLinksSchema, type: Type.Literal('buildBetaNotifications') },
  { ref: 'BuildBetaNotification' },
)

export type BuildBetaNotification = Static<typeof BuildBetaNotificationSchema>

export const BuildBetaNotificationCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      relationships: Type.Object({
        build: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('builds') }),
        }),
      }),
      type: Type.Literal('buildBetaNotifications'),
    }),
  },
  { ref: 'BuildBetaNotificationCreateRequest' },
)

export type BuildBetaNotificationCreateRequest = Static<
  typeof BuildBetaNotificationCreateRequestSchema
>

export const BuildBetaNotificationResponseSchema = Type.Object(
  { data: BuildBetaNotificationSchema, links: DocumentLinksSchema },
  { ref: 'BuildBetaNotificationResponse' },
)

export type BuildBetaNotificationResponse = Static<typeof BuildBetaNotificationResponseSchema>

export const IconAssetTypeSchema = Type.Union(
  [
    Type.Literal('APP_STORE'),
    Type.Literal('MESSAGES_APP_STORE'),
    Type.Literal('WATCH_APP_STORE'),
    Type.Literal('TV_OS_HOME_SCREEN'),
    Type.Literal('TV_OS_TOP_SHELF'),
  ],
  { ref: 'IconAssetType' },
)

export type IconAssetType = Static<typeof IconAssetTypeSchema>

export const BuildIconSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        iconAsset: Type.Optional(ImageAssetSchema),
        iconType: Type.Optional(IconAssetTypeSchema),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    type: Type.Literal('buildIcons'),
  },
  { ref: 'BuildIcon' },
)

export type BuildIcon = Static<typeof BuildIconSchema>

export const BuildIconsResponseSchema = Type.Object(
  {
    data: Type.Array(BuildIconSchema),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BuildIconsResponse' },
)

export type BuildIconsResponse = Static<typeof BuildIconsResponseSchema>

export const BuildIndividualTestersLinkagesRequestSchema = Type.Object(
  { data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('betaTesters') })) },
  { ref: 'BuildIndividualTestersLinkagesRequest' },
)

export type BuildIndividualTestersLinkagesRequest = Static<
  typeof BuildIndividualTestersLinkagesRequestSchema
>

export const BuildIndividualTestersLinkagesResponseSchema = Type.Object(
  {
    data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('betaTesters') })),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BuildIndividualTestersLinkagesResponse' },
)

export type BuildIndividualTestersLinkagesResponse = Static<
  typeof BuildIndividualTestersLinkagesResponseSchema
>

export const DiagnosticSignatureSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        diagnosticType: Type.Optional(Type.Literal('DISK_WRITES')),
        signature: Type.Optional(Type.String()),
        weight: Type.Optional(Type.Number()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    type: Type.Literal('diagnosticSignatures'),
  },
  { ref: 'DiagnosticSignature' },
)

export type DiagnosticSignature = Static<typeof DiagnosticSignatureSchema>

export const BuildResponseSchema = Type.Object(
  {
    data: BuildSchema,
    included: Type.Optional(
      Type.Array(
        Type.Union([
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
  { ref: 'BuildResponse' },
)

export type BuildResponse = Static<typeof BuildResponseSchema>

export const BuildUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          expired: Type.Optional(Type.Boolean()),
          usesNonExemptEncryption: Type.Optional(Type.Boolean()),
        }),
      ),
      id: Type.String(),
      relationships: Type.Optional(
        Type.Object({
          appEncryptionDeclaration: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Object({ id: Type.String(), type: Type.Literal('appEncryptionDeclarations') }),
              ),
            }),
          ),
        }),
      ),
      type: Type.Literal('builds'),
    }),
  },
  { ref: 'BuildUpdateRequest' },
)

export type BuildUpdateRequest = Static<typeof BuildUpdateRequestSchema>

export const BuildsResponseSchema = Type.Object(
  {
    data: Type.Array(BuildSchema),
    included: Type.Optional(
      Type.Array(
        Type.Union([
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
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BuildsResponse' },
)

export type BuildsResponse = Static<typeof BuildsResponseSchema>

export const BundleIdPlatformSchema = Type.Union([Type.Literal('IOS'), Type.Literal('MAC_OS')], {
  ref: 'BundleIdPlatform',
})

export type BundleIdPlatform = Static<typeof BundleIdPlatformSchema>

export const BundleIdSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        identifier: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        platform: Type.Optional(BundleIdPlatformSchema),
        seedId: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        app: Type.Optional(
          Type.Object({
            data: Type.Optional(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        bundleIdCapabilities: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(
                Type.Object({ id: Type.String(), type: Type.Literal('bundleIdCapabilities') }),
              ),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        profiles: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('profiles') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: Type.Literal('bundleIds'),
  },
  { ref: 'BundleId' },
)

export type BundleId = Static<typeof BundleIdSchema>

export const CapabilityTypeSchema = Type.Union(
  [
    Type.Literal('ICLOUD'),
    Type.Literal('IN_APP_PURCHASE'),
    Type.Literal('GAME_CENTER'),
    Type.Literal('PUSH_NOTIFICATIONS'),
    Type.Literal('WALLET'),
    Type.Literal('INTER_APP_AUDIO'),
    Type.Literal('MAPS'),
    Type.Literal('ASSOCIATED_DOMAINS'),
    Type.Literal('PERSONAL_VPN'),
    Type.Literal('APP_GROUPS'),
    Type.Literal('HEALTHKIT'),
    Type.Literal('HOMEKIT'),
    Type.Literal('WIRELESS_ACCESSORY_CONFIGURATION'),
    Type.Literal('APPLE_PAY'),
    Type.Literal('DATA_PROTECTION'),
    Type.Literal('SIRIKIT'),
    Type.Literal('NETWORK_EXTENSIONS'),
    Type.Literal('MULTIPATH'),
    Type.Literal('HOT_SPOT'),
    Type.Literal('NFC_TAG_READING'),
    Type.Literal('CLASSKIT'),
    Type.Literal('AUTOFILL_CREDENTIAL_PROVIDER'),
    Type.Literal('ACCESS_WIFI_INFORMATION'),
    Type.Literal('NETWORK_CUSTOM_PROTOCOL'),
    Type.Literal('COREMEDIA_HLS_LOW_LATENCY'),
    Type.Literal('SYSTEM_EXTENSION_INSTALL'),
    Type.Literal('USER_MANAGEMENT'),
    Type.Literal('APPLE_ID_AUTH'),
  ],
  { ref: 'CapabilityType' },
)

export type CapabilityType = Static<typeof CapabilityTypeSchema>

export const CapabilityOptionSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    enabledByDefault: Type.Optional(Type.Boolean()),
    key: Type.Optional(
      Type.Union([
        Type.Literal('XCODE_5'),
        Type.Literal('XCODE_6'),
        Type.Literal('COMPLETE_PROTECTION'),
        Type.Literal('PROTECTED_UNLESS_OPEN'),
        Type.Literal('PROTECTED_UNTIL_FIRST_USER_AUTH'),
        Type.Literal('PRIMARY_APP_CONSENT'),
      ]),
    ),
    name: Type.Optional(Type.String()),
    supportsWildcard: Type.Optional(Type.Boolean()),
  },
  { ref: 'CapabilityOption' },
)

export type CapabilityOption = Static<typeof CapabilityOptionSchema>

export const CapabilitySettingSchema = Type.Object(
  {
    allowedInstances: Type.Optional(
      Type.Union([Type.Literal('ENTRY'), Type.Literal('SINGLE'), Type.Literal('MULTIPLE')]),
    ),
    description: Type.Optional(Type.String()),
    enabledByDefault: Type.Optional(Type.Boolean()),
    key: Type.Optional(
      Type.Union([
        Type.Literal('ICLOUD_VERSION'),
        Type.Literal('DATA_PROTECTION_PERMISSION_LEVEL'),
        Type.Literal('APPLE_ID_AUTH_APP_CONSENT'),
      ]),
    ),
    minInstances: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    options: Type.Optional(Type.Array(CapabilityOptionSchema)),
    visible: Type.Optional(Type.Boolean()),
  },
  { ref: 'CapabilitySetting' },
)

export type CapabilitySetting = Static<typeof CapabilitySettingSchema>

export const BundleIdCapabilitySchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        capabilityType: Type.Optional(CapabilityTypeSchema),
        settings: Type.Optional(Type.Array(CapabilitySettingSchema)),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    type: Type.Literal('bundleIdCapabilities'),
  },
  { ref: 'BundleIdCapability' },
)

export type BundleIdCapability = Static<typeof BundleIdCapabilitySchema>

export const BundleIdCapabilitiesResponseSchema = Type.Object(
  {
    data: Type.Array(BundleIdCapabilitySchema),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BundleIdCapabilitiesResponse' },
)

export type BundleIdCapabilitiesResponse = Static<typeof BundleIdCapabilitiesResponseSchema>

export const BundleIdCapabilityCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({
        capabilityType: CapabilityTypeSchema,
        settings: Type.Optional(Type.Array(CapabilitySettingSchema)),
      }),
      relationships: Type.Object({
        bundleId: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('bundleIds') }),
        }),
      }),
      type: Type.Literal('bundleIdCapabilities'),
    }),
  },
  { ref: 'BundleIdCapabilityCreateRequest' },
)

export type BundleIdCapabilityCreateRequest = Static<typeof BundleIdCapabilityCreateRequestSchema>

export const BundleIdCapabilityResponseSchema = Type.Object(
  { data: BundleIdCapabilitySchema, links: DocumentLinksSchema },
  { ref: 'BundleIdCapabilityResponse' },
)

export type BundleIdCapabilityResponse = Static<typeof BundleIdCapabilityResponseSchema>

export const BundleIdCapabilityUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          capabilityType: Type.Optional(CapabilityTypeSchema),
          settings: Type.Optional(Type.Array(CapabilitySettingSchema)),
        }),
      ),
      id: Type.String(),
      type: Type.Literal('bundleIdCapabilities'),
    }),
  },
  { ref: 'BundleIdCapabilityUpdateRequest' },
)

export type BundleIdCapabilityUpdateRequest = Static<typeof BundleIdCapabilityUpdateRequestSchema>

export const BundleIdCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({
        identifier: Type.String(),
        name: Type.String(),
        platform: BundleIdPlatformSchema,
        seedId: Type.Optional(Type.String()),
      }),
      type: Type.Literal('bundleIds'),
    }),
  },
  { ref: 'BundleIdCreateRequest' },
)

export type BundleIdCreateRequest = Static<typeof BundleIdCreateRequestSchema>

export const ProfileSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        createdDate: Type.Optional(Type.String({ format: 'date-time' })),
        expirationDate: Type.Optional(Type.String({ format: 'date-time' })),
        name: Type.Optional(Type.String()),
        platform: Type.Optional(BundleIdPlatformSchema),
        profileContent: Type.Optional(Type.String()),
        profileState: Type.Optional(Type.Union([Type.Literal('ACTIVE'), Type.Literal('INVALID')])),
        profileType: Type.Optional(
          Type.Union([
            Type.Literal('IOS_APP_DEVELOPMENT'),
            Type.Literal('IOS_APP_STORE'),
            Type.Literal('IOS_APP_ADHOC'),
            Type.Literal('IOS_APP_INHOUSE'),
            Type.Literal('MAC_APP_DEVELOPMENT'),
            Type.Literal('MAC_APP_STORE'),
            Type.Literal('MAC_APP_DIRECT'),
            Type.Literal('TVOS_APP_DEVELOPMENT'),
            Type.Literal('TVOS_APP_STORE'),
            Type.Literal('TVOS_APP_ADHOC'),
            Type.Literal('TVOS_APP_INHOUSE'),
            Type.Literal('MAC_CATALYST_APP_DEVELOPMENT'),
            Type.Literal('MAC_CATALYST_APP_STORE'),
            Type.Literal('MAC_CATALYST_APP_DIRECT'),
          ]),
        ),
        uuid: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        bundleId: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Object({ id: Type.String(), type: Type.Literal('bundleIds') }),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        certificates: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('certificates') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
        devices: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('devices') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: Type.Literal('profiles'),
  },
  { ref: 'Profile' },
)

export type Profile = Static<typeof ProfileSchema>

export const BundleIdResponseSchema = Type.Object(
  {
    data: BundleIdSchema,
    included: Type.Optional(
      Type.Array(Type.Union([ProfileSchema, BundleIdCapabilitySchema, AppSchema])),
    ),
    links: DocumentLinksSchema,
  },
  { ref: 'BundleIdResponse' },
)

export type BundleIdResponse = Static<typeof BundleIdResponseSchema>

export const BundleIdUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(Type.Object({ name: Type.Optional(Type.String()) })),
      id: Type.String(),
      type: Type.Literal('bundleIds'),
    }),
  },
  { ref: 'BundleIdUpdateRequest' },
)

export type BundleIdUpdateRequest = Static<typeof BundleIdUpdateRequestSchema>

export const BundleIdsResponseSchema = Type.Object(
  {
    data: Type.Array(BundleIdSchema),
    included: Type.Optional(
      Type.Array(Type.Union([ProfileSchema, BundleIdCapabilitySchema, AppSchema])),
    ),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'BundleIdsResponse' },
)

export type BundleIdsResponse = Static<typeof BundleIdsResponseSchema>

export const CertificateTypeSchema = Type.Union(
  [
    Type.Literal('IOS_DEVELOPMENT'),
    Type.Literal('IOS_DISTRIBUTION'),
    Type.Literal('MAC_APP_DISTRIBUTION'),
    Type.Literal('MAC_INSTALLER_DISTRIBUTION'),
    Type.Literal('MAC_APP_DEVELOPMENT'),
    Type.Literal('DEVELOPER_ID_KEXT'),
    Type.Literal('DEVELOPER_ID_APPLICATION'),
    Type.Literal('DEVELOPMENT'),
    Type.Literal('DISTRIBUTION'),
  ],
  { ref: 'CertificateType' },
)

export type CertificateType = Static<typeof CertificateTypeSchema>

export const CertificateSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        certificateContent: Type.Optional(Type.String()),
        certificateType: Type.Optional(CertificateTypeSchema),
        displayName: Type.Optional(Type.String()),
        expirationDate: Type.Optional(Type.String({ format: 'date-time' })),
        name: Type.Optional(Type.String()),
        platform: Type.Optional(BundleIdPlatformSchema),
        serialNumber: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    type: Type.Literal('certificates'),
  },
  { ref: 'Certificate' },
)

export type Certificate = Static<typeof CertificateSchema>

export const CertificateCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({
        certificateType: CertificateTypeSchema,
        csrContent: Type.String(),
      }),
      type: Type.Literal('certificates'),
    }),
  },
  { ref: 'CertificateCreateRequest' },
)

export type CertificateCreateRequest = Static<typeof CertificateCreateRequestSchema>

export const CertificateResponseSchema = Type.Object(
  { data: CertificateSchema, links: DocumentLinksSchema },
  { ref: 'CertificateResponse' },
)

export type CertificateResponse = Static<typeof CertificateResponseSchema>

export const CertificatesResponseSchema = Type.Object(
  {
    data: Type.Array(CertificateSchema),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'CertificatesResponse' },
)

export type CertificatesResponse = Static<typeof CertificatesResponseSchema>

export const DeviceSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        addedDate: Type.Optional(Type.String({ format: 'date-time' })),
        deviceClass: Type.Optional(
          Type.Union([
            Type.Literal('APPLE_WATCH'),
            Type.Literal('IPAD'),
            Type.Literal('IPHONE'),
            Type.Literal('IPOD'),
            Type.Literal('APPLE_TV'),
            Type.Literal('MAC'),
          ]),
        ),
        model: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        platform: Type.Optional(BundleIdPlatformSchema),
        status: Type.Optional(Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')])),
        udid: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    type: Type.Literal('devices'),
  },
  { ref: 'Device' },
)

export type Device = Static<typeof DeviceSchema>

export const DeviceCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({
        name: Type.String(),
        platform: BundleIdPlatformSchema,
        udid: Type.String(),
      }),
      type: Type.Literal('devices'),
    }),
  },
  { ref: 'DeviceCreateRequest' },
)

export type DeviceCreateRequest = Static<typeof DeviceCreateRequestSchema>

export const DeviceResponseSchema = Type.Object(
  { data: DeviceSchema, links: DocumentLinksSchema },
  { ref: 'DeviceResponse' },
)

export type DeviceResponse = Static<typeof DeviceResponseSchema>

export const DeviceUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          name: Type.Optional(Type.String()),
          status: Type.Optional(Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')])),
        }),
      ),
      id: Type.String(),
      type: Type.Literal('devices'),
    }),
  },
  { ref: 'DeviceUpdateRequest' },
)

export type DeviceUpdateRequest = Static<typeof DeviceUpdateRequestSchema>

export const DevicesResponseSchema = Type.Object(
  {
    data: Type.Array(DeviceSchema),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'DevicesResponse' },
)

export type DevicesResponse = Static<typeof DevicesResponseSchema>

export const DiagnosticLogSchema = Type.Object(
  { id: Type.String(), links: ResourceLinksSchema, type: Type.Literal('diagnosticLogs') },
  { ref: 'DiagnosticLog' },
)

export type DiagnosticLog = Static<typeof DiagnosticLogSchema>

export const DiagnosticLogsResponseSchema = Type.Object(
  {
    data: Type.Array(DiagnosticLogSchema),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'DiagnosticLogsResponse' },
)

export type DiagnosticLogsResponse = Static<typeof DiagnosticLogsResponseSchema>

export const DiagnosticSignaturesResponseSchema = Type.Object(
  {
    data: Type.Array(DiagnosticSignatureSchema),
    included: Type.Optional(Type.Array(DiagnosticLogSchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'DiagnosticSignaturesResponse' },
)

export type DiagnosticSignaturesResponse = Static<typeof DiagnosticSignaturesResponseSchema>

export const EndUserLicenseAgreementCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({ agreementText: Type.String() }),
      relationships: Type.Object({
        app: Type.Object({ data: Type.Object({ id: Type.String(), type: Type.Literal('apps') }) }),
        territories: Type.Object({
          data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('territories') })),
        }),
      }),
      type: Type.Literal('endUserLicenseAgreements'),
    }),
  },
  { ref: 'EndUserLicenseAgreementCreateRequest' },
)

export type EndUserLicenseAgreementCreateRequest = Static<
  typeof EndUserLicenseAgreementCreateRequestSchema
>

export const EndUserLicenseAgreementResponseSchema = Type.Object(
  {
    data: EndUserLicenseAgreementSchema,
    included: Type.Optional(Type.Array(TerritorySchema)),
    links: DocumentLinksSchema,
  },
  { ref: 'EndUserLicenseAgreementResponse' },
)

export type EndUserLicenseAgreementResponse = Static<typeof EndUserLicenseAgreementResponseSchema>

export const EndUserLicenseAgreementUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(Type.Object({ agreementText: Type.Optional(Type.String()) })),
      id: Type.String(),
      relationships: Type.Optional(
        Type.Object({
          territories: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('territories') })),
              ),
            }),
          ),
        }),
      ),
      type: Type.Literal('endUserLicenseAgreements'),
    }),
  },
  { ref: 'EndUserLicenseAgreementUpdateRequest' },
)

export type EndUserLicenseAgreementUpdateRequest = Static<
  typeof EndUserLicenseAgreementUpdateRequestSchema
>

export const ErrorResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.String(),
          detail: Type.String(),
          id: Type.Optional(Type.String()),
          source: Type.Optional(
            Type.Union([
              Type.Object({ pointer: Type.Optional(Type.String()) }),
              Type.Object({ parameter: Type.Optional(Type.String()) }),
            ]),
          ),
          status: Type.String(),
          title: Type.String(),
        }),
      ),
    ),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({ id: Type.String(), type: Type.Literal('gameCenterEnabledVersions') }),
    ),
  },
  { ref: 'GameCenterEnabledVersionCompatibleVersionsLinkagesRequest' },
)

export type GameCenterEnabledVersionCompatibleVersionsLinkagesRequest = Static<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema
>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({ id: Type.String(), type: Type.Literal('gameCenterEnabledVersions') }),
    ),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'GameCenterEnabledVersionCompatibleVersionsLinkagesResponse' },
)

export type GameCenterEnabledVersionCompatibleVersionsLinkagesResponse = Static<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema
>

export const GameCenterEnabledVersionsResponseSchema = Type.Object(
  {
    data: Type.Array(GameCenterEnabledVersionSchema),
    included: Type.Optional(Type.Array(GameCenterEnabledVersionSchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'GameCenterEnabledVersionsResponse' },
)

export type GameCenterEnabledVersionsResponse = Static<
  typeof GameCenterEnabledVersionsResponseSchema
>

export const IdfaDeclarationCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({
        attributesActionWithPreviousAd: Type.Boolean(),
        attributesAppInstallationToPreviousAd: Type.Boolean(),
        honorsLimitedAdTracking: Type.Boolean(),
        servesAds: Type.Boolean(),
      }),
      relationships: Type.Object({
        appStoreVersion: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('appStoreVersions') }),
        }),
      }),
      type: Type.Literal('idfaDeclarations'),
    }),
  },
  { ref: 'IdfaDeclarationCreateRequest' },
)

export type IdfaDeclarationCreateRequest = Static<typeof IdfaDeclarationCreateRequestSchema>

export const IdfaDeclarationResponseSchema = Type.Object(
  { data: IdfaDeclarationSchema, links: DocumentLinksSchema },
  { ref: 'IdfaDeclarationResponse' },
)

export type IdfaDeclarationResponse = Static<typeof IdfaDeclarationResponseSchema>

export const IdfaDeclarationUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          attributesActionWithPreviousAd: Type.Optional(Type.Boolean()),
          attributesAppInstallationToPreviousAd: Type.Optional(Type.Boolean()),
          honorsLimitedAdTracking: Type.Optional(Type.Boolean()),
          servesAds: Type.Optional(Type.Boolean()),
        }),
      ),
      id: Type.String(),
      type: Type.Literal('idfaDeclarations'),
    }),
  },
  { ref: 'IdfaDeclarationUpdateRequest' },
)

export type IdfaDeclarationUpdateRequest = Static<typeof IdfaDeclarationUpdateRequestSchema>

export const InAppPurchaseResponseSchema = Type.Object(
  { data: InAppPurchaseSchema, links: DocumentLinksSchema },
  { ref: 'InAppPurchaseResponse' },
)

export type InAppPurchaseResponse = Static<typeof InAppPurchaseResponseSchema>

export const InAppPurchasesResponseSchema = Type.Object(
  {
    data: Type.Array(InAppPurchaseSchema),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'InAppPurchasesResponse' },
)

export type InAppPurchasesResponse = Static<typeof InAppPurchasesResponseSchema>

export const PerfPowerMetricsResponseSchema = Type.Object(
  {
    data: Type.Array(PerfPowerMetricSchema),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'PerfPowerMetricsResponse' },
)

export type PerfPowerMetricsResponse = Static<typeof PerfPowerMetricsResponseSchema>

export const PreReleaseVersionsResponseSchema = Type.Object(
  {
    data: Type.Array(PrereleaseVersionSchema),
    included: Type.Optional(Type.Array(Type.Union([BuildSchema, AppSchema]))),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'PreReleaseVersionsResponse' },
)

export type PreReleaseVersionsResponse = Static<typeof PreReleaseVersionsResponseSchema>

export const PrereleaseVersionResponseSchema = Type.Object(
  {
    data: PrereleaseVersionSchema,
    included: Type.Optional(Type.Array(Type.Union([BuildSchema, AppSchema]))),
    links: DocumentLinksSchema,
  },
  { ref: 'PrereleaseVersionResponse' },
)

export type PrereleaseVersionResponse = Static<typeof PrereleaseVersionResponseSchema>

export const ProfileCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({
        name: Type.String(),
        profileType: Type.Union([
          Type.Literal('IOS_APP_DEVELOPMENT'),
          Type.Literal('IOS_APP_STORE'),
          Type.Literal('IOS_APP_ADHOC'),
          Type.Literal('IOS_APP_INHOUSE'),
          Type.Literal('MAC_APP_DEVELOPMENT'),
          Type.Literal('MAC_APP_STORE'),
          Type.Literal('MAC_APP_DIRECT'),
          Type.Literal('TVOS_APP_DEVELOPMENT'),
          Type.Literal('TVOS_APP_STORE'),
          Type.Literal('TVOS_APP_ADHOC'),
          Type.Literal('TVOS_APP_INHOUSE'),
          Type.Literal('MAC_CATALYST_APP_DEVELOPMENT'),
          Type.Literal('MAC_CATALYST_APP_STORE'),
          Type.Literal('MAC_CATALYST_APP_DIRECT'),
        ]),
      }),
      relationships: Type.Object({
        bundleId: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('bundleIds') }),
        }),
        certificates: Type.Object({
          data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('certificates') })),
        }),
        devices: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('devices') })),
            ),
          }),
        ),
      }),
      type: Type.Literal('profiles'),
    }),
  },
  { ref: 'ProfileCreateRequest' },
)

export type ProfileCreateRequest = Static<typeof ProfileCreateRequestSchema>

export const ProfileResponseSchema = Type.Object(
  {
    data: ProfileSchema,
    included: Type.Optional(
      Type.Array(Type.Union([BundleIdSchema, DeviceSchema, CertificateSchema])),
    ),
    links: DocumentLinksSchema,
  },
  { ref: 'ProfileResponse' },
)

export type ProfileResponse = Static<typeof ProfileResponseSchema>

export const ProfilesResponseSchema = Type.Object(
  {
    data: Type.Array(ProfileSchema),
    included: Type.Optional(
      Type.Array(Type.Union([BundleIdSchema, DeviceSchema, CertificateSchema])),
    ),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'ProfilesResponse' },
)

export type ProfilesResponse = Static<typeof ProfilesResponseSchema>

export const RoutingAppCoverageCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({ fileName: Type.String(), fileSize: Type.Integer() }),
      relationships: Type.Object({
        appStoreVersion: Type.Object({
          data: Type.Object({ id: Type.String(), type: Type.Literal('appStoreVersions') }),
        }),
      }),
      type: Type.Literal('routingAppCoverages'),
    }),
  },
  { ref: 'RoutingAppCoverageCreateRequest' },
)

export type RoutingAppCoverageCreateRequest = Static<typeof RoutingAppCoverageCreateRequestSchema>

export const RoutingAppCoverageResponseSchema = Type.Object(
  { data: RoutingAppCoverageSchema, links: DocumentLinksSchema },
  { ref: 'RoutingAppCoverageResponse' },
)

export type RoutingAppCoverageResponse = Static<typeof RoutingAppCoverageResponseSchema>

export const RoutingAppCoverageUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          sourceFileChecksum: Type.Optional(Type.String()),
          uploaded: Type.Optional(Type.Boolean()),
        }),
      ),
      id: Type.String(),
      type: Type.Literal('routingAppCoverages'),
    }),
  },
  { ref: 'RoutingAppCoverageUpdateRequest' },
)

export type RoutingAppCoverageUpdateRequest = Static<typeof RoutingAppCoverageUpdateRequestSchema>

export const TerritoriesResponseSchema = Type.Object(
  {
    data: Type.Array(TerritorySchema),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'TerritoriesResponse' },
)

export type TerritoriesResponse = Static<typeof TerritoriesResponseSchema>

export const TerritoryResponseSchema = Type.Object(
  { data: TerritorySchema, links: DocumentLinksSchema },
  { ref: 'TerritoryResponse' },
)

export type TerritoryResponse = Static<typeof TerritoryResponseSchema>

export const UserRoleSchema = Type.Union(
  [
    Type.Literal('ADMIN'),
    Type.Literal('FINANCE'),
    Type.Literal('TECHNICAL'),
    Type.Literal('ACCOUNT_HOLDER'),
    Type.Literal('READ_ONLY'),
    Type.Literal('SALES'),
    Type.Literal('MARKETING'),
    Type.Literal('APP_MANAGER'),
    Type.Literal('DEVELOPER'),
    Type.Literal('ACCESS_TO_REPORTS'),
    Type.Literal('CUSTOMER_SUPPORT'),
    Type.Literal('CREATE_APPS'),
    Type.Literal('CLOUD_MANAGED_DEVELOPER_ID'),
    Type.Literal('CLOUD_MANAGED_APP_DISTRIBUTION'),
  ],
  { ref: 'UserRole' },
)

export type UserRole = Static<typeof UserRoleSchema>

export const UserSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        allAppsVisible: Type.Optional(Type.Boolean()),
        firstName: Type.Optional(Type.String()),
        lastName: Type.Optional(Type.String()),
        provisioningAllowed: Type.Optional(Type.Boolean()),
        roles: Type.Optional(Type.Array(UserRoleSchema)),
        username: Type.Optional(Type.String()),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        visibleApps: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: Type.Literal('users'),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const UserInvitationSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object({
        allAppsVisible: Type.Optional(Type.Boolean()),
        email: Type.Optional(Type.String({ format: 'email' })),
        expirationDate: Type.Optional(Type.String({ format: 'date-time' })),
        firstName: Type.Optional(Type.String()),
        lastName: Type.Optional(Type.String()),
        provisioningAllowed: Type.Optional(Type.Boolean()),
        roles: Type.Optional(Type.Array(UserRoleSchema)),
      }),
    ),
    id: Type.String(),
    links: ResourceLinksSchema,
    relationships: Type.Optional(
      Type.Object({
        visibleApps: Type.Optional(
          Type.Object({
            data: Type.Optional(
              Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
            ),
            links: Type.Optional(
              Type.Object({
                related: Type.Optional(Type.String()),
                self: Type.Optional(Type.String()),
              }),
            ),
            meta: Type.Optional(PagingInformationSchema),
          }),
        ),
      }),
    ),
    type: Type.Literal('userInvitations'),
  },
  { ref: 'UserInvitation' },
)

export type UserInvitation = Static<typeof UserInvitationSchema>

export const UserInvitationCreateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Object({
        allAppsVisible: Type.Optional(Type.Boolean()),
        email: Type.String({ format: 'email' }),
        firstName: Type.String(),
        lastName: Type.String(),
        provisioningAllowed: Type.Optional(Type.Boolean()),
        roles: Type.Array(UserRoleSchema),
      }),
      relationships: Type.Optional(
        Type.Object({
          visibleApps: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
              ),
            }),
          ),
        }),
      ),
      type: Type.Literal('userInvitations'),
    }),
  },
  { ref: 'UserInvitationCreateRequest' },
)

export type UserInvitationCreateRequest = Static<typeof UserInvitationCreateRequestSchema>

export const UserInvitationResponseSchema = Type.Object(
  {
    data: UserInvitationSchema,
    included: Type.Optional(Type.Array(AppSchema)),
    links: DocumentLinksSchema,
  },
  { ref: 'UserInvitationResponse' },
)

export type UserInvitationResponse = Static<typeof UserInvitationResponseSchema>

export const UserInvitationsResponseSchema = Type.Object(
  {
    data: Type.Array(UserInvitationSchema),
    included: Type.Optional(Type.Array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'UserInvitationsResponse' },
)

export type UserInvitationsResponse = Static<typeof UserInvitationsResponseSchema>

export const UserResponseSchema = Type.Object(
  { data: UserSchema, included: Type.Optional(Type.Array(AppSchema)), links: DocumentLinksSchema },
  { ref: 'UserResponse' },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const UserUpdateRequestSchema = Type.Object(
  {
    data: Type.Object({
      attributes: Type.Optional(
        Type.Object({
          allAppsVisible: Type.Optional(Type.Boolean()),
          provisioningAllowed: Type.Optional(Type.Boolean()),
          roles: Type.Optional(Type.Array(UserRoleSchema)),
        }),
      ),
      id: Type.String(),
      relationships: Type.Optional(
        Type.Object({
          visibleApps: Type.Optional(
            Type.Object({
              data: Type.Optional(
                Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
              ),
            }),
          ),
        }),
      ),
      type: Type.Literal('users'),
    }),
  },
  { ref: 'UserUpdateRequest' },
)

export type UserUpdateRequest = Static<typeof UserUpdateRequestSchema>

export const UserVisibleAppsLinkagesRequestSchema = Type.Object(
  { data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('apps') })) },
  { ref: 'UserVisibleAppsLinkagesRequest' },
)

export type UserVisibleAppsLinkagesRequest = Static<typeof UserVisibleAppsLinkagesRequestSchema>

export const UserVisibleAppsLinkagesResponseSchema = Type.Object(
  {
    data: Type.Array(Type.Object({ id: Type.String(), type: Type.Literal('apps') })),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'UserVisibleAppsLinkagesResponse' },
)

export type UserVisibleAppsLinkagesResponse = Static<typeof UserVisibleAppsLinkagesResponseSchema>

export const UsersResponseSchema = Type.Object(
  {
    data: Type.Array(UserSchema),
    included: Type.Optional(Type.Array(AppSchema)),
    links: PagedDocumentLinksSchema,
    meta: Type.Optional(PagingInformationSchema),
  },
  { ref: 'UsersResponse' },
)

export type UsersResponse = Static<typeof UsersResponseSchema>

export const ItcBearerTokenSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
