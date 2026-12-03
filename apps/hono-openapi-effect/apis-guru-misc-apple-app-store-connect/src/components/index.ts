import { Schema } from 'effect'

export const KidsAgeBandSchema = Schema.Literals([
  'FIVE_AND_UNDER',
  'SIX_TO_EIGHT',
  'NINE_TO_ELEVEN',
]).annotate({ identifier: 'KidsAgeBand' })

export type KidsAgeBand = Schema.Schema.Type<typeof KidsAgeBandSchema>

export const ResourceLinksSchema = Schema.Struct({ self: Schema.String }).annotate({
  identifier: 'ResourceLinks',
})

export type ResourceLinks = Schema.Schema.Type<typeof ResourceLinksSchema>

export const AgeRatingDeclarationSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      alcoholTobaccoOrDrugUseOrReferences: Schema.optionalKey(
        Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
      ),
      contests: Schema.optionalKey(
        Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
      ),
      gambling: Schema.optionalKey(Schema.Boolean),
      gamblingAndContests: Schema.optionalKey(
        Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
      ),
      gamblingSimulated: Schema.optionalKey(
        Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
      ),
      horrorOrFearThemes: Schema.optionalKey(
        Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
      ),
      kidsAgeBand: Schema.optionalKey(KidsAgeBandSchema),
      matureOrSuggestiveThemes: Schema.optionalKey(
        Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
      ),
      medicalOrTreatmentInformation: Schema.optionalKey(
        Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
      ),
      profanityOrCrudeHumor: Schema.optionalKey(
        Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
      ),
      seventeenPlus: Schema.optionalKey(Schema.Boolean),
      sexualContentGraphicAndNudity: Schema.optionalKey(
        Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
      ),
      sexualContentOrNudity: Schema.optionalKey(
        Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
      ),
      unrestrictedWebAccess: Schema.optionalKey(Schema.Boolean),
      violenceCartoonOrFantasy: Schema.optionalKey(
        Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
      ),
      violenceRealistic: Schema.optionalKey(
        Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
      ),
      violenceRealisticProlongedGraphicOrSadistic: Schema.optionalKey(
        Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
      ),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('ageRatingDeclarations'),
}).annotate({ identifier: 'AgeRatingDeclaration' })

export type AgeRatingDeclaration = Schema.Schema.Type<typeof AgeRatingDeclarationSchema>

export const DocumentLinksSchema = Schema.Struct({ self: Schema.String }).annotate({
  identifier: 'DocumentLinks',
})

export type DocumentLinks = Schema.Schema.Type<typeof DocumentLinksSchema>

export const AgeRatingDeclarationResponseSchema = Schema.Struct({
  data: AgeRatingDeclarationSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AgeRatingDeclarationResponse' })

export type AgeRatingDeclarationResponse = Schema.Schema.Type<
  typeof AgeRatingDeclarationResponseSchema
>

export const AgeRatingDeclarationUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        alcoholTobaccoOrDrugUseOrReferences: Schema.optionalKey(
          Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        ),
        contests: Schema.optionalKey(
          Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        ),
        gambling: Schema.optionalKey(Schema.Boolean),
        gamblingAndContests: Schema.optionalKey(
          Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
        ),
        gamblingSimulated: Schema.optionalKey(
          Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        ),
        horrorOrFearThemes: Schema.optionalKey(
          Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        ),
        kidsAgeBand: Schema.optionalKey(KidsAgeBandSchema),
        matureOrSuggestiveThemes: Schema.optionalKey(
          Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        ),
        medicalOrTreatmentInformation: Schema.optionalKey(
          Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        ),
        profanityOrCrudeHumor: Schema.optionalKey(
          Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        ),
        seventeenPlus: Schema.optionalKey(Schema.Boolean),
        sexualContentGraphicAndNudity: Schema.optionalKey(
          Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        ),
        sexualContentOrNudity: Schema.optionalKey(
          Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        ),
        unrestrictedWebAccess: Schema.optionalKey(Schema.Boolean),
        violenceCartoonOrFantasy: Schema.optionalKey(
          Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        ),
        violenceRealistic: Schema.optionalKey(
          Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        ),
        violenceRealisticProlongedGraphicOrSadistic: Schema.optionalKey(
          Schema.Literals(['NONE', 'INFREQUENT_OR_MILD', 'FREQUENT_OR_INTENSE']),
        ),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('ageRatingDeclarations'),
  }),
}).annotate({ identifier: 'AgeRatingDeclarationUpdateRequest' })

export type AgeRatingDeclarationUpdateRequest = Schema.Schema.Type<
  typeof AgeRatingDeclarationUpdateRequestSchema
>

export const PagingInformationSchema = Schema.Struct({
  paging: Schema.Struct({
    limit: Schema.Number.check(Schema.isInt()),
    total: Schema.Number.check(Schema.isInt()),
  }),
}).annotate({ identifier: 'PagingInformation' })

export type PagingInformation = Schema.Schema.Type<typeof PagingInformationSchema>

export const AppSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      availableInNewTerritories: Schema.optionalKey(Schema.Boolean),
      bundleId: Schema.optionalKey(Schema.String),
      contentRightsDeclaration: Schema.optionalKey(
        Schema.Literals(['DOES_NOT_USE_THIRD_PARTY_CONTENT', 'USES_THIRD_PARTY_CONTENT']),
      ),
      isOrEverWasMadeForKids: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(Schema.String),
      primaryLocale: Schema.optionalKey(Schema.String),
      sku: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      appInfos: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('appInfos') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      appStoreVersions: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreVersions') }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      availableTerritories: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('territories') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      betaAppLocalizations: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('betaAppLocalizations') }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      betaAppReviewDetail: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('betaAppReviewDetails') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      betaGroups: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaGroups') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      betaLicenseAgreement: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('betaLicenseAgreements') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      builds: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      endUserLicenseAgreement: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('endUserLicenseAgreements') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      gameCenterEnabledVersions: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String,
                type: Schema.Literal('gameCenterEnabledVersions'),
              }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      inAppPurchases: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('inAppPurchases') }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      preOrder: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appPreOrders') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      preReleaseVersions: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('preReleaseVersions') }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      prices: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('appPrices') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
    }),
  ),
  type: Schema.Literal('apps'),
}).annotate({ identifier: 'App' })

export type App = Schema.Schema.Type<typeof AppSchema>

export const AppBetaTestersLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') })),
}).annotate({ identifier: 'AppBetaTestersLinkagesRequest' })

export type AppBetaTestersLinkagesRequest = Schema.Schema.Type<
  typeof AppBetaTestersLinkagesRequestSchema
>

export const PlatformSchema = Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']).annotate({
  identifier: 'Platform',
})

export type Platform = Schema.Schema.Type<typeof PlatformSchema>

export const AppCategorySchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({ platforms: Schema.optionalKey(Schema.Array(PlatformSchema)) }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      parent: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      subcategories: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appCategories'),
}).annotate({ identifier: 'AppCategory' })

export type AppCategory = Schema.Schema.Type<typeof AppCategorySchema>

export const PagedDocumentLinksSchema = Schema.Struct({
  first: Schema.optionalKey(Schema.String),
  next: Schema.optionalKey(Schema.String),
  self: Schema.String,
}).annotate({ identifier: 'PagedDocumentLinks' })

export type PagedDocumentLinks = Schema.Schema.Type<typeof PagedDocumentLinksSchema>

export const AppCategoriesResponseSchema = Schema.Struct({
  data: Schema.Array(AppCategorySchema),
  included: Schema.optionalKey(Schema.Array(Schema.Union([AppCategorySchema, AppCategorySchema]))),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppCategoriesResponse' })

export type AppCategoriesResponse = Schema.Schema.Type<typeof AppCategoriesResponseSchema>

export const AppCategoryResponseSchema = Schema.Struct({
  data: AppCategorySchema,
  included: Schema.optionalKey(Schema.Array(Schema.Union([AppCategorySchema, AppCategorySchema]))),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppCategoryResponse' })

export type AppCategoryResponse = Schema.Schema.Type<typeof AppCategoryResponseSchema>

export const AppEncryptionDeclarationStateSchema = Schema.Literals([
  'IN_REVIEW',
  'APPROVED',
  'REJECTED',
  'INVALID',
  'EXPIRED',
]).annotate({ identifier: 'AppEncryptionDeclarationState' })

export type AppEncryptionDeclarationState = Schema.Schema.Type<
  typeof AppEncryptionDeclarationStateSchema
>

export const AppEncryptionDeclarationSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      appEncryptionDeclarationState: Schema.optionalKey(AppEncryptionDeclarationStateSchema),
      availableOnFrenchStore: Schema.optionalKey(Schema.Boolean),
      codeValue: Schema.optionalKey(Schema.String),
      containsProprietaryCryptography: Schema.optionalKey(Schema.Boolean),
      containsThirdPartyCryptography: Schema.optionalKey(Schema.Boolean),
      documentName: Schema.optionalKey(Schema.String),
      documentType: Schema.optionalKey(Schema.String),
      documentUrl: Schema.optionalKey(Schema.String),
      exempt: Schema.optionalKey(Schema.Boolean),
      platform: Schema.optionalKey(PlatformSchema),
      uploadedDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      usesEncryption: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appEncryptionDeclarations'),
}).annotate({ identifier: 'AppEncryptionDeclaration' })

export type AppEncryptionDeclaration = Schema.Schema.Type<typeof AppEncryptionDeclarationSchema>

export const AppEncryptionDeclarationBuildsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
}).annotate({ identifier: 'AppEncryptionDeclarationBuildsLinkagesRequest' })

export type AppEncryptionDeclarationBuildsLinkagesRequest = Schema.Schema.Type<
  typeof AppEncryptionDeclarationBuildsLinkagesRequestSchema
>

export const AppEncryptionDeclarationResponseSchema = Schema.Struct({
  data: AppEncryptionDeclarationSchema,
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppEncryptionDeclarationResponse' })

export type AppEncryptionDeclarationResponse = Schema.Schema.Type<
  typeof AppEncryptionDeclarationResponseSchema
>

export const AppEncryptionDeclarationsResponseSchema = Schema.Struct({
  data: Schema.Array(AppEncryptionDeclarationSchema),
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppEncryptionDeclarationsResponse' })

export type AppEncryptionDeclarationsResponse = Schema.Schema.Type<
  typeof AppEncryptionDeclarationsResponseSchema
>

export const AppStoreAgeRatingSchema = Schema.Literals([
  'FOUR_PLUS',
  'NINE_PLUS',
  'TWELVE_PLUS',
  'SEVENTEEN_PLUS',
]).annotate({ identifier: 'AppStoreAgeRating' })

export type AppStoreAgeRating = Schema.Schema.Type<typeof AppStoreAgeRatingSchema>

export const AppStoreVersionStateSchema = Schema.Literals([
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
]).annotate({ identifier: 'AppStoreVersionState' })

export type AppStoreVersionState = Schema.Schema.Type<typeof AppStoreVersionStateSchema>

export const BrazilAgeRatingSchema = Schema.Literals([
  'L',
  'TEN',
  'TWELVE',
  'FOURTEEN',
  'SIXTEEN',
  'EIGHTEEN',
]).annotate({ identifier: 'BrazilAgeRating' })

export type BrazilAgeRating = Schema.Schema.Type<typeof BrazilAgeRatingSchema>

export const AppInfoSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      appStoreAgeRating: Schema.optionalKey(AppStoreAgeRatingSchema),
      appStoreState: Schema.optionalKey(AppStoreVersionStateSchema),
      brazilAgeRating: Schema.optionalKey(BrazilAgeRatingSchema),
      kidsAgeBand: Schema.optionalKey(KidsAgeBandSchema),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      ageRatingDeclaration: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('ageRatingDeclarations') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      app: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      appInfoLocalizations: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('appInfoLocalizations') }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      primaryCategory: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      primarySubcategoryOne: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      primarySubcategoryTwo: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      secondaryCategory: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      secondarySubcategoryOne: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      secondarySubcategoryTwo: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appInfos'),
}).annotate({ identifier: 'AppInfo' })

export type AppInfo = Schema.Schema.Type<typeof AppInfoSchema>

export const AppInfoLocalizationSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      locale: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      privacyPolicyText: Schema.optionalKey(Schema.String),
      privacyPolicyUrl: Schema.optionalKey(Schema.String),
      subtitle: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      appInfo: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appInfos') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appInfoLocalizations'),
}).annotate({ identifier: 'AppInfoLocalization' })

export type AppInfoLocalization = Schema.Schema.Type<typeof AppInfoLocalizationSchema>

export const AppInfoLocalizationCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      locale: Schema.String,
      name: Schema.optionalKey(Schema.String),
      privacyPolicyText: Schema.optionalKey(Schema.String),
      privacyPolicyUrl: Schema.optionalKey(Schema.String),
      subtitle: Schema.optionalKey(Schema.String),
    }),
    relationships: Schema.Struct({
      appInfo: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('appInfos') }),
      }),
    }),
    type: Schema.Literal('appInfoLocalizations'),
  }),
}).annotate({ identifier: 'AppInfoLocalizationCreateRequest' })

export type AppInfoLocalizationCreateRequest = Schema.Schema.Type<
  typeof AppInfoLocalizationCreateRequestSchema
>

export const AppInfoLocalizationResponseSchema = Schema.Struct({
  data: AppInfoLocalizationSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppInfoLocalizationResponse' })

export type AppInfoLocalizationResponse = Schema.Schema.Type<
  typeof AppInfoLocalizationResponseSchema
>

export const AppInfoLocalizationUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        privacyPolicyText: Schema.optionalKey(Schema.String),
        privacyPolicyUrl: Schema.optionalKey(Schema.String),
        subtitle: Schema.optionalKey(Schema.String),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('appInfoLocalizations'),
  }),
}).annotate({ identifier: 'AppInfoLocalizationUpdateRequest' })

export type AppInfoLocalizationUpdateRequest = Schema.Schema.Type<
  typeof AppInfoLocalizationUpdateRequestSchema
>

export const AppInfoLocalizationsResponseSchema = Schema.Struct({
  data: Schema.Array(AppInfoLocalizationSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppInfoLocalizationsResponse' })

export type AppInfoLocalizationsResponse = Schema.Schema.Type<
  typeof AppInfoLocalizationsResponseSchema
>

export const AppInfoResponseSchema = Schema.Struct({
  data: AppInfoSchema,
  included: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
}).annotate({ identifier: 'AppInfoResponse' })

export type AppInfoResponse = Schema.Schema.Type<typeof AppInfoResponseSchema>

export const AppInfoUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    id: Schema.String,
    relationships: Schema.optionalKey(
      Schema.Struct({
        primaryCategory: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
            ),
          }),
        ),
        primarySubcategoryOne: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
            ),
          }),
        ),
        primarySubcategoryTwo: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
            ),
          }),
        ),
        secondaryCategory: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
            ),
          }),
        ),
        secondarySubcategoryOne: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
            ),
          }),
        ),
        secondarySubcategoryTwo: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('appCategories') }),
            ),
          }),
        ),
      }),
    ),
    type: Schema.Literal('appInfos'),
  }),
}).annotate({ identifier: 'AppInfoUpdateRequest' })

export type AppInfoUpdateRequest = Schema.Schema.Type<typeof AppInfoUpdateRequestSchema>

export const AppInfosResponseSchema = Schema.Struct({
  data: Schema.Array(AppInfoSchema),
  included: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppInfosResponse' })

export type AppInfosResponse = Schema.Schema.Type<typeof AppInfosResponseSchema>

export const AppMediaStateErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AppMediaStateError' })

export type AppMediaStateError = Schema.Schema.Type<typeof AppMediaStateErrorSchema>

export const AppMediaAssetStateSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(AppMediaStateErrorSchema)),
  state: Schema.optionalKey(
    Schema.Literals(['AWAITING_UPLOAD', 'UPLOAD_COMPLETE', 'COMPLETE', 'FAILED']),
  ),
  warnings: Schema.optionalKey(Schema.Array(AppMediaStateErrorSchema)),
}).annotate({ identifier: 'AppMediaAssetState' })

export type AppMediaAssetState = Schema.Schema.Type<typeof AppMediaAssetStateSchema>

export const AppPreOrderSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      appReleaseDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      preOrderAvailableDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appPreOrders'),
}).annotate({ identifier: 'AppPreOrder' })

export type AppPreOrder = Schema.Schema.Type<typeof AppPreOrderSchema>

export const AppPreOrderCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        appReleaseDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    ),
    relationships: Schema.Struct({
      app: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
      }),
    }),
    type: Schema.Literal('appPreOrders'),
  }),
}).annotate({ identifier: 'AppPreOrderCreateRequest' })

export type AppPreOrderCreateRequest = Schema.Schema.Type<typeof AppPreOrderCreateRequestSchema>

export const AppPreOrderResponseSchema = Schema.Struct({
  data: AppPreOrderSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppPreOrderResponse' })

export type AppPreOrderResponse = Schema.Schema.Type<typeof AppPreOrderResponseSchema>

export const AppPreOrderUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        appReleaseDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('appPreOrders'),
  }),
}).annotate({ identifier: 'AppPreOrderUpdateRequest' })

export type AppPreOrderUpdateRequest = Schema.Schema.Type<typeof AppPreOrderUpdateRequestSchema>

export const ImageAssetSchema = Schema.Struct({
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  templateUrl: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ImageAsset' })

export type ImageAsset = Schema.Schema.Type<typeof ImageAssetSchema>

export const UploadOperationHeaderSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UploadOperationHeader' })

export type UploadOperationHeader = Schema.Schema.Type<typeof UploadOperationHeaderSchema>

export const UploadOperationSchema = Schema.Struct({
  length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  method: Schema.optionalKey(Schema.String),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  requestHeaders: Schema.optionalKey(Schema.Array(UploadOperationHeaderSchema)),
  url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UploadOperation' })

export type UploadOperation = Schema.Schema.Type<typeof UploadOperationSchema>

export const AppPreviewSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      assetDeliveryState: Schema.optionalKey(AppMediaAssetStateSchema),
      fileName: Schema.optionalKey(Schema.String),
      fileSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      mimeType: Schema.optionalKey(Schema.String),
      previewFrameTimeCode: Schema.optionalKey(Schema.String),
      previewImage: Schema.optionalKey(ImageAssetSchema),
      sourceFileChecksum: Schema.optionalKey(Schema.String),
      uploadOperations: Schema.optionalKey(Schema.Array(UploadOperationSchema)),
      videoUrl: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      appPreviewSet: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appPreviewSets') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appPreviews'),
}).annotate({ identifier: 'AppPreview' })

export type AppPreview = Schema.Schema.Type<typeof AppPreviewSchema>

export const AppPreviewCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      fileName: Schema.String,
      fileSize: Schema.Number.check(Schema.isInt()),
      mimeType: Schema.optionalKey(Schema.String),
      previewFrameTimeCode: Schema.optionalKey(Schema.String),
    }),
    relationships: Schema.Struct({
      appPreviewSet: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('appPreviewSets') }),
      }),
    }),
    type: Schema.Literal('appPreviews'),
  }),
}).annotate({ identifier: 'AppPreviewCreateRequest' })

export type AppPreviewCreateRequest = Schema.Schema.Type<typeof AppPreviewCreateRequestSchema>

export const AppPreviewResponseSchema = Schema.Struct({
  data: AppPreviewSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppPreviewResponse' })

export type AppPreviewResponse = Schema.Schema.Type<typeof AppPreviewResponseSchema>

export const PreviewTypeSchema = Schema.Literals([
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
]).annotate({ identifier: 'PreviewType' })

export type PreviewType = Schema.Schema.Type<typeof PreviewTypeSchema>

export const AppPreviewSetSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({ previewType: Schema.optionalKey(PreviewTypeSchema) }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      appPreviews: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('appPreviews') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      appStoreVersionLocalization: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String,
              type: Schema.Literal('appStoreVersionLocalizations'),
            }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appPreviewSets'),
}).annotate({ identifier: 'AppPreviewSet' })

export type AppPreviewSet = Schema.Schema.Type<typeof AppPreviewSetSchema>

export const AppPreviewSetAppPreviewsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('appPreviews') })),
}).annotate({ identifier: 'AppPreviewSetAppPreviewsLinkagesRequest' })

export type AppPreviewSetAppPreviewsLinkagesRequest = Schema.Schema.Type<
  typeof AppPreviewSetAppPreviewsLinkagesRequestSchema
>

export const AppPreviewSetAppPreviewsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('appPreviews') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppPreviewSetAppPreviewsLinkagesResponse' })

export type AppPreviewSetAppPreviewsLinkagesResponse = Schema.Schema.Type<
  typeof AppPreviewSetAppPreviewsLinkagesResponseSchema
>

export const AppPreviewSetCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({ previewType: PreviewTypeSchema }),
    relationships: Schema.Struct({
      appStoreVersionLocalization: Schema.Struct({
        data: Schema.Struct({
          id: Schema.String,
          type: Schema.Literal('appStoreVersionLocalizations'),
        }),
      }),
    }),
    type: Schema.Literal('appPreviewSets'),
  }),
}).annotate({ identifier: 'AppPreviewSetCreateRequest' })

export type AppPreviewSetCreateRequest = Schema.Schema.Type<typeof AppPreviewSetCreateRequestSchema>

export const AppPreviewSetResponseSchema = Schema.Struct({
  data: AppPreviewSetSchema,
  included: Schema.optionalKey(Schema.Array(AppPreviewSchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppPreviewSetResponse' })

export type AppPreviewSetResponse = Schema.Schema.Type<typeof AppPreviewSetResponseSchema>

export const AppPreviewSetsResponseSchema = Schema.Struct({
  data: Schema.Array(AppPreviewSetSchema),
  included: Schema.optionalKey(Schema.Array(AppPreviewSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppPreviewSetsResponse' })

export type AppPreviewSetsResponse = Schema.Schema.Type<typeof AppPreviewSetsResponseSchema>

export const AppPreviewUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        previewFrameTimeCode: Schema.optionalKey(Schema.String),
        sourceFileChecksum: Schema.optionalKey(Schema.String),
        uploaded: Schema.optionalKey(Schema.Boolean),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('appPreviews'),
  }),
}).annotate({ identifier: 'AppPreviewUpdateRequest' })

export type AppPreviewUpdateRequest = Schema.Schema.Type<typeof AppPreviewUpdateRequestSchema>

export const AppPreviewsResponseSchema = Schema.Struct({
  data: Schema.Array(AppPreviewSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppPreviewsResponse' })

export type AppPreviewsResponse = Schema.Schema.Type<typeof AppPreviewsResponseSchema>

export const AppPriceSchema = Schema.Struct({
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      priceTier: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appPriceTiers') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appPrices'),
}).annotate({ identifier: 'AppPrice' })

export type AppPrice = Schema.Schema.Type<typeof AppPriceSchema>

export const AppPricePointSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      customerPrice: Schema.optionalKey(Schema.String),
      proceeds: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      priceTier: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appPriceTiers') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      territory: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('territories') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appPricePoints'),
}).annotate({ identifier: 'AppPricePoint' })

export type AppPricePoint = Schema.Schema.Type<typeof AppPricePointSchema>

export const TerritorySchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Struct({ currency: Schema.optionalKey(Schema.String) })),
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('territories'),
}).annotate({ identifier: 'Territory' })

export type Territory = Schema.Schema.Type<typeof TerritorySchema>

export const AppPricePointResponseSchema = Schema.Struct({
  data: AppPricePointSchema,
  included: Schema.optionalKey(Schema.Array(TerritorySchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppPricePointResponse' })

export type AppPricePointResponse = Schema.Schema.Type<typeof AppPricePointResponseSchema>

export const AppPricePointsResponseSchema = Schema.Struct({
  data: Schema.Array(AppPricePointSchema),
  included: Schema.optionalKey(Schema.Array(TerritorySchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppPricePointsResponse' })

export type AppPricePointsResponse = Schema.Schema.Type<typeof AppPricePointsResponseSchema>

export const AppPriceResponseSchema = Schema.Struct({
  data: AppPriceSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppPriceResponse' })

export type AppPriceResponse = Schema.Schema.Type<typeof AppPriceResponseSchema>

export const AppPriceTierSchema = Schema.Struct({
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      pricePoints: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('appPricePoints') }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appPriceTiers'),
}).annotate({ identifier: 'AppPriceTier' })

export type AppPriceTier = Schema.Schema.Type<typeof AppPriceTierSchema>

export const AppPriceTierResponseSchema = Schema.Struct({
  data: AppPriceTierSchema,
  included: Schema.optionalKey(Schema.Array(AppPricePointSchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppPriceTierResponse' })

export type AppPriceTierResponse = Schema.Schema.Type<typeof AppPriceTierResponseSchema>

export const AppPriceTiersResponseSchema = Schema.Struct({
  data: Schema.Array(AppPriceTierSchema),
  included: Schema.optionalKey(Schema.Array(AppPricePointSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppPriceTiersResponse' })

export type AppPriceTiersResponse = Schema.Schema.Type<typeof AppPriceTiersResponseSchema>

export const AppPricesResponseSchema = Schema.Struct({
  data: Schema.Array(AppPriceSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppPricesResponse' })

export type AppPricesResponse = Schema.Schema.Type<typeof AppPricesResponseSchema>

export const BetaGroupSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      createdDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      feedbackEnabled: Schema.optionalKey(Schema.Boolean),
      isInternalGroup: Schema.optionalKey(Schema.Boolean),
      name: Schema.optionalKey(Schema.String),
      publicLink: Schema.optionalKey(Schema.String),
      publicLinkEnabled: Schema.optionalKey(Schema.Boolean),
      publicLinkId: Schema.optionalKey(Schema.String),
      publicLinkLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      publicLinkLimitEnabled: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      betaTesters: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      builds: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
    }),
  ),
  type: Schema.Literal('betaGroups'),
}).annotate({ identifier: 'BetaGroup' })

export type BetaGroup = Schema.Schema.Type<typeof BetaGroupSchema>

export const AppStoreVersionSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      appStoreState: Schema.optionalKey(AppStoreVersionStateSchema),
      copyright: Schema.optionalKey(Schema.String),
      createdDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      downloadable: Schema.optionalKey(Schema.Boolean),
      earliestReleaseDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      platform: Schema.optionalKey(PlatformSchema),
      releaseType: Schema.optionalKey(Schema.Literals(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED'])),
      usesIdfa: Schema.optionalKey(Schema.Boolean),
      versionString: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      ageRatingDeclaration: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('ageRatingDeclarations') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }).annotate({ jsonSchemaDeprecated: true }),
      ),
      app: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      appStoreReviewDetail: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreReviewDetails') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      appStoreVersionLocalizations: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String,
                type: Schema.Literal('appStoreVersionLocalizations'),
              }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      appStoreVersionPhasedRelease: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String,
              type: Schema.Literal('appStoreVersionPhasedReleases'),
            }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      appStoreVersionSubmission: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String,
              type: Schema.Literal('appStoreVersionSubmissions'),
            }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      build: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      idfaDeclaration: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('idfaDeclarations') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      routingAppCoverage: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('routingAppCoverages') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appStoreVersions'),
}).annotate({ identifier: 'AppStoreVersion' })

export type AppStoreVersion = Schema.Schema.Type<typeof AppStoreVersionSchema>

export const PrereleaseVersionSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      platform: Schema.optionalKey(PlatformSchema),
      version: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      builds: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
    }),
  ),
  type: Schema.Literal('preReleaseVersions'),
}).annotate({ identifier: 'PrereleaseVersion' })

export type PrereleaseVersion = Schema.Schema.Type<typeof PrereleaseVersionSchema>

export const BetaAppLocalizationSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      feedbackEmail: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.String),
      marketingUrl: Schema.optionalKey(Schema.String),
      privacyPolicyUrl: Schema.optionalKey(Schema.String),
      tvOsPrivacyPolicy: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('betaAppLocalizations'),
}).annotate({ identifier: 'BetaAppLocalization' })

export type BetaAppLocalization = Schema.Schema.Type<typeof BetaAppLocalizationSchema>

export const BuildSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      expirationDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      expired: Schema.optionalKey(Schema.Boolean),
      iconAssetToken: Schema.optionalKey(ImageAssetSchema),
      minOsVersion: Schema.optionalKey(Schema.String),
      processingState: Schema.optionalKey(
        Schema.Literals(['PROCESSING', 'FAILED', 'INVALID', 'VALID']),
      ),
      uploadedDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      usesNonExemptEncryption: Schema.optionalKey(Schema.Boolean),
      version: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      appEncryptionDeclaration: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appEncryptionDeclarations') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      appStoreVersion: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreVersions') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      betaAppReviewSubmission: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('betaAppReviewSubmissions') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      betaBuildLocalizations: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('betaBuildLocalizations') }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      buildBetaDetail: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('buildBetaDetails') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      icons: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('buildIcons') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      individualTesters: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      preReleaseVersion: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('preReleaseVersions') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('builds'),
}).annotate({ identifier: 'Build' })

export type Build = Schema.Schema.Type<typeof BuildSchema>

export const BetaLicenseAgreementSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({ agreementText: Schema.optionalKey(Schema.String) }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('betaLicenseAgreements'),
}).annotate({ identifier: 'BetaLicenseAgreement' })

export type BetaLicenseAgreement = Schema.Schema.Type<typeof BetaLicenseAgreementSchema>

export const BetaAppReviewDetailSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      contactEmail: Schema.optionalKey(Schema.String),
      contactFirstName: Schema.optionalKey(Schema.String),
      contactLastName: Schema.optionalKey(Schema.String),
      contactPhone: Schema.optionalKey(Schema.String),
      demoAccountName: Schema.optionalKey(Schema.String),
      demoAccountPassword: Schema.optionalKey(Schema.String),
      demoAccountRequired: Schema.optionalKey(Schema.Boolean),
      notes: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('betaAppReviewDetails'),
}).annotate({ identifier: 'BetaAppReviewDetail' })

export type BetaAppReviewDetail = Schema.Schema.Type<typeof BetaAppReviewDetailSchema>

export const EndUserLicenseAgreementSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({ agreementText: Schema.optionalKey(Schema.String) }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      territories: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('territories') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
    }),
  ),
  type: Schema.Literal('endUserLicenseAgreements'),
}).annotate({ identifier: 'EndUserLicenseAgreement' })

export type EndUserLicenseAgreement = Schema.Schema.Type<typeof EndUserLicenseAgreementSchema>

export const InAppPurchaseSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      inAppPurchaseType: Schema.optionalKey(
        Schema.Literals([
          'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
          'NON_CONSUMABLE',
          'CONSUMABLE',
          'NON_RENEWING_SUBSCRIPTION',
          'FREE_SUBSCRIPTION',
        ]),
      ),
      productId: Schema.optionalKey(Schema.String),
      referenceName: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(
        Schema.Literals([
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
      ),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      apps: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
    }),
  ),
  type: Schema.Literal('inAppPurchases'),
}).annotate({ identifier: 'InAppPurchase' })

export type InAppPurchase = Schema.Schema.Type<typeof InAppPurchaseSchema>

export const GameCenterEnabledVersionSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      iconAsset: Schema.optionalKey(ImageAssetSchema),
      platform: Schema.optionalKey(PlatformSchema),
      versionString: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      compatibleVersions: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String,
                type: Schema.Literal('gameCenterEnabledVersions'),
              }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
    }),
  ),
  type: Schema.Literal('gameCenterEnabledVersions'),
}).annotate({ identifier: 'GameCenterEnabledVersion' })

export type GameCenterEnabledVersion = Schema.Schema.Type<typeof GameCenterEnabledVersionSchema>

export const PerfPowerMetricSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      deviceType: Schema.optionalKey(Schema.String),
      metricType: Schema.optionalKey(
        Schema.Literals([
          'DISK',
          'HANG',
          'BATTERY',
          'LAUNCH',
          'MEMORY',
          'ANIMATION',
          'TERMINATION',
        ]),
      ),
      platform: Schema.optionalKey(Schema.Literal('IOS')),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('perfPowerMetrics'),
}).annotate({ identifier: 'PerfPowerMetric' })

export type PerfPowerMetric = Schema.Schema.Type<typeof PerfPowerMetricSchema>

export const AppResponseSchema = Schema.Struct({
  data: AppSchema,
  included: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
}).annotate({ identifier: 'AppResponse' })

export type AppResponse = Schema.Schema.Type<typeof AppResponseSchema>

export const AppScreenshotSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      assetDeliveryState: Schema.optionalKey(AppMediaAssetStateSchema),
      assetToken: Schema.optionalKey(Schema.String),
      assetType: Schema.optionalKey(Schema.String),
      fileName: Schema.optionalKey(Schema.String),
      fileSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      imageAsset: Schema.optionalKey(ImageAssetSchema),
      sourceFileChecksum: Schema.optionalKey(Schema.String),
      uploadOperations: Schema.optionalKey(Schema.Array(UploadOperationSchema)),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      appScreenshotSet: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appScreenshotSets') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appScreenshots'),
}).annotate({ identifier: 'AppScreenshot' })

export type AppScreenshot = Schema.Schema.Type<typeof AppScreenshotSchema>

export const AppScreenshotCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      fileName: Schema.String,
      fileSize: Schema.Number.check(Schema.isInt()),
    }),
    relationships: Schema.Struct({
      appScreenshotSet: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('appScreenshotSets') }),
      }),
    }),
    type: Schema.Literal('appScreenshots'),
  }),
}).annotate({ identifier: 'AppScreenshotCreateRequest' })

export type AppScreenshotCreateRequest = Schema.Schema.Type<typeof AppScreenshotCreateRequestSchema>

export const AppScreenshotResponseSchema = Schema.Struct({
  data: AppScreenshotSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppScreenshotResponse' })

export type AppScreenshotResponse = Schema.Schema.Type<typeof AppScreenshotResponseSchema>

export const ScreenshotDisplayTypeSchema = Schema.Literals([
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
]).annotate({ identifier: 'ScreenshotDisplayType' })

export type ScreenshotDisplayType = Schema.Schema.Type<typeof ScreenshotDisplayTypeSchema>

export const AppScreenshotSetSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({ screenshotDisplayType: Schema.optionalKey(ScreenshotDisplayTypeSchema) }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      appScreenshots: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('appScreenshots') }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      appStoreVersionLocalization: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String,
              type: Schema.Literal('appStoreVersionLocalizations'),
            }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appScreenshotSets'),
}).annotate({ identifier: 'AppScreenshotSet' })

export type AppScreenshotSet = Schema.Schema.Type<typeof AppScreenshotSetSchema>

export const AppScreenshotSetAppScreenshotsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('appScreenshots') })),
}).annotate({ identifier: 'AppScreenshotSetAppScreenshotsLinkagesRequest' })

export type AppScreenshotSetAppScreenshotsLinkagesRequest = Schema.Schema.Type<
  typeof AppScreenshotSetAppScreenshotsLinkagesRequestSchema
>

export const AppScreenshotSetAppScreenshotsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('appScreenshots') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppScreenshotSetAppScreenshotsLinkagesResponse' })

export type AppScreenshotSetAppScreenshotsLinkagesResponse = Schema.Schema.Type<
  typeof AppScreenshotSetAppScreenshotsLinkagesResponseSchema
>

export const AppScreenshotSetCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({ screenshotDisplayType: ScreenshotDisplayTypeSchema }),
    relationships: Schema.Struct({
      appStoreVersionLocalization: Schema.Struct({
        data: Schema.Struct({
          id: Schema.String,
          type: Schema.Literal('appStoreVersionLocalizations'),
        }),
      }),
    }),
    type: Schema.Literal('appScreenshotSets'),
  }),
}).annotate({ identifier: 'AppScreenshotSetCreateRequest' })

export type AppScreenshotSetCreateRequest = Schema.Schema.Type<
  typeof AppScreenshotSetCreateRequestSchema
>

export const AppScreenshotSetResponseSchema = Schema.Struct({
  data: AppScreenshotSetSchema,
  included: Schema.optionalKey(Schema.Array(AppScreenshotSchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppScreenshotSetResponse' })

export type AppScreenshotSetResponse = Schema.Schema.Type<typeof AppScreenshotSetResponseSchema>

export const AppScreenshotSetsResponseSchema = Schema.Struct({
  data: Schema.Array(AppScreenshotSetSchema),
  included: Schema.optionalKey(Schema.Array(AppScreenshotSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppScreenshotSetsResponse' })

export type AppScreenshotSetsResponse = Schema.Schema.Type<typeof AppScreenshotSetsResponseSchema>

export const AppScreenshotUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        sourceFileChecksum: Schema.optionalKey(Schema.String),
        uploaded: Schema.optionalKey(Schema.Boolean),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('appScreenshots'),
  }),
}).annotate({ identifier: 'AppScreenshotUpdateRequest' })

export type AppScreenshotUpdateRequest = Schema.Schema.Type<typeof AppScreenshotUpdateRequestSchema>

export const AppScreenshotsResponseSchema = Schema.Struct({
  data: Schema.Array(AppScreenshotSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppScreenshotsResponse' })

export type AppScreenshotsResponse = Schema.Schema.Type<typeof AppScreenshotsResponseSchema>

export const AppStoreReviewAttachmentSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      assetDeliveryState: Schema.optionalKey(AppMediaAssetStateSchema),
      fileName: Schema.optionalKey(Schema.String),
      fileSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      sourceFileChecksum: Schema.optionalKey(Schema.String),
      uploadOperations: Schema.optionalKey(Schema.Array(UploadOperationSchema)),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      appStoreReviewDetail: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreReviewDetails') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appStoreReviewAttachments'),
}).annotate({ identifier: 'AppStoreReviewAttachment' })

export type AppStoreReviewAttachment = Schema.Schema.Type<typeof AppStoreReviewAttachmentSchema>

export const AppStoreReviewAttachmentCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      fileName: Schema.String,
      fileSize: Schema.Number.check(Schema.isInt()),
    }),
    relationships: Schema.Struct({
      appStoreReviewDetail: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreReviewDetails') }),
      }),
    }),
    type: Schema.Literal('appStoreReviewAttachments'),
  }),
}).annotate({ identifier: 'AppStoreReviewAttachmentCreateRequest' })

export type AppStoreReviewAttachmentCreateRequest = Schema.Schema.Type<
  typeof AppStoreReviewAttachmentCreateRequestSchema
>

export const AppStoreReviewAttachmentResponseSchema = Schema.Struct({
  data: AppStoreReviewAttachmentSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppStoreReviewAttachmentResponse' })

export type AppStoreReviewAttachmentResponse = Schema.Schema.Type<
  typeof AppStoreReviewAttachmentResponseSchema
>

export const AppStoreReviewAttachmentUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        sourceFileChecksum: Schema.optionalKey(Schema.String),
        uploaded: Schema.optionalKey(Schema.Boolean),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('appStoreReviewAttachments'),
  }),
}).annotate({ identifier: 'AppStoreReviewAttachmentUpdateRequest' })

export type AppStoreReviewAttachmentUpdateRequest = Schema.Schema.Type<
  typeof AppStoreReviewAttachmentUpdateRequestSchema
>

export const AppStoreReviewAttachmentsResponseSchema = Schema.Struct({
  data: Schema.Array(AppStoreReviewAttachmentSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppStoreReviewAttachmentsResponse' })

export type AppStoreReviewAttachmentsResponse = Schema.Schema.Type<
  typeof AppStoreReviewAttachmentsResponseSchema
>

export const AppStoreReviewDetailSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      contactEmail: Schema.optionalKey(Schema.String),
      contactFirstName: Schema.optionalKey(Schema.String),
      contactLastName: Schema.optionalKey(Schema.String),
      contactPhone: Schema.optionalKey(Schema.String),
      demoAccountName: Schema.optionalKey(Schema.String),
      demoAccountPassword: Schema.optionalKey(Schema.String),
      demoAccountRequired: Schema.optionalKey(Schema.Boolean),
      notes: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      appStoreReviewAttachments: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String,
                type: Schema.Literal('appStoreReviewAttachments'),
              }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      appStoreVersion: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreVersions') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appStoreReviewDetails'),
}).annotate({ identifier: 'AppStoreReviewDetail' })

export type AppStoreReviewDetail = Schema.Schema.Type<typeof AppStoreReviewDetailSchema>

export const AppStoreReviewDetailCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        contactEmail: Schema.optionalKey(Schema.String),
        contactFirstName: Schema.optionalKey(Schema.String),
        contactLastName: Schema.optionalKey(Schema.String),
        contactPhone: Schema.optionalKey(Schema.String),
        demoAccountName: Schema.optionalKey(Schema.String),
        demoAccountPassword: Schema.optionalKey(Schema.String),
        demoAccountRequired: Schema.optionalKey(Schema.Boolean),
        notes: Schema.optionalKey(Schema.String),
      }),
    ),
    relationships: Schema.Struct({
      appStoreVersion: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreVersions') }),
      }),
    }),
    type: Schema.Literal('appStoreReviewDetails'),
  }),
}).annotate({ identifier: 'AppStoreReviewDetailCreateRequest' })

export type AppStoreReviewDetailCreateRequest = Schema.Schema.Type<
  typeof AppStoreReviewDetailCreateRequestSchema
>

export const AppStoreReviewDetailResponseSchema = Schema.Struct({
  data: AppStoreReviewDetailSchema,
  included: Schema.optionalKey(Schema.Array(AppStoreReviewAttachmentSchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppStoreReviewDetailResponse' })

export type AppStoreReviewDetailResponse = Schema.Schema.Type<
  typeof AppStoreReviewDetailResponseSchema
>

export const AppStoreReviewDetailUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        contactEmail: Schema.optionalKey(Schema.String),
        contactFirstName: Schema.optionalKey(Schema.String),
        contactLastName: Schema.optionalKey(Schema.String),
        contactPhone: Schema.optionalKey(Schema.String),
        demoAccountName: Schema.optionalKey(Schema.String),
        demoAccountPassword: Schema.optionalKey(Schema.String),
        demoAccountRequired: Schema.optionalKey(Schema.Boolean),
        notes: Schema.optionalKey(Schema.String),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('appStoreReviewDetails'),
  }),
}).annotate({ identifier: 'AppStoreReviewDetailUpdateRequest' })

export type AppStoreReviewDetailUpdateRequest = Schema.Schema.Type<
  typeof AppStoreReviewDetailUpdateRequestSchema
>

export const AppStoreVersionBuildLinkageRequestSchema = Schema.Struct({
  data: Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
}).annotate({ identifier: 'AppStoreVersionBuildLinkageRequest' })

export type AppStoreVersionBuildLinkageRequest = Schema.Schema.Type<
  typeof AppStoreVersionBuildLinkageRequestSchema
>

export const AppStoreVersionBuildLinkageResponseSchema = Schema.Struct({
  data: Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppStoreVersionBuildLinkageResponse' })

export type AppStoreVersionBuildLinkageResponse = Schema.Schema.Type<
  typeof AppStoreVersionBuildLinkageResponseSchema
>

export const AppStoreVersionCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      copyright: Schema.optionalKey(Schema.String),
      earliestReleaseDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      platform: PlatformSchema,
      releaseType: Schema.optionalKey(Schema.Literals(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED'])),
      usesIdfa: Schema.optionalKey(Schema.Boolean),
      versionString: Schema.String,
    }),
    relationships: Schema.Struct({
      app: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
      }),
      build: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
          ),
        }),
      ),
    }),
    type: Schema.Literal('appStoreVersions'),
  }),
}).annotate({ identifier: 'AppStoreVersionCreateRequest' })

export type AppStoreVersionCreateRequest = Schema.Schema.Type<
  typeof AppStoreVersionCreateRequestSchema
>

export const AppStoreVersionLocalizationSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      keywords: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.String),
      marketingUrl: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      promotionalText: Schema.optionalKey(Schema.String),
      supportUrl: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      whatsNew: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      appPreviewSets: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('appPreviewSets') }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      appScreenshotSets: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('appScreenshotSets') }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      appStoreVersion: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreVersions') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appStoreVersionLocalizations'),
}).annotate({ identifier: 'AppStoreVersionLocalization' })

export type AppStoreVersionLocalization = Schema.Schema.Type<
  typeof AppStoreVersionLocalizationSchema
>

export const AppStoreVersionLocalizationCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      keywords: Schema.optionalKey(Schema.String),
      locale: Schema.String,
      marketingUrl: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      promotionalText: Schema.optionalKey(Schema.String),
      supportUrl: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      whatsNew: Schema.optionalKey(Schema.String),
    }),
    relationships: Schema.Struct({
      appStoreVersion: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreVersions') }),
      }),
    }),
    type: Schema.Literal('appStoreVersionLocalizations'),
  }),
}).annotate({ identifier: 'AppStoreVersionLocalizationCreateRequest' })

export type AppStoreVersionLocalizationCreateRequest = Schema.Schema.Type<
  typeof AppStoreVersionLocalizationCreateRequestSchema
>

export const AppStoreVersionLocalizationResponseSchema = Schema.Struct({
  data: AppStoreVersionLocalizationSchema,
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([AppScreenshotSetSchema, AppPreviewSetSchema])),
  ),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppStoreVersionLocalizationResponse' })

export type AppStoreVersionLocalizationResponse = Schema.Schema.Type<
  typeof AppStoreVersionLocalizationResponseSchema
>

export const AppStoreVersionLocalizationUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        description: Schema.optionalKey(Schema.String),
        keywords: Schema.optionalKey(Schema.String),
        marketingUrl: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        promotionalText: Schema.optionalKey(Schema.String),
        supportUrl: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ),
        whatsNew: Schema.optionalKey(Schema.String),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('appStoreVersionLocalizations'),
  }),
}).annotate({ identifier: 'AppStoreVersionLocalizationUpdateRequest' })

export type AppStoreVersionLocalizationUpdateRequest = Schema.Schema.Type<
  typeof AppStoreVersionLocalizationUpdateRequestSchema
>

export const AppStoreVersionLocalizationsResponseSchema = Schema.Struct({
  data: Schema.Array(AppStoreVersionLocalizationSchema),
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([AppScreenshotSetSchema, AppPreviewSetSchema])),
  ),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppStoreVersionLocalizationsResponse' })

export type AppStoreVersionLocalizationsResponse = Schema.Schema.Type<
  typeof AppStoreVersionLocalizationsResponseSchema
>

export const PhasedReleaseStateSchema = Schema.Literals([
  'INACTIVE',
  'ACTIVE',
  'PAUSED',
  'COMPLETE',
]).annotate({ identifier: 'PhasedReleaseState' })

export type PhasedReleaseState = Schema.Schema.Type<typeof PhasedReleaseStateSchema>

export const AppStoreVersionPhasedReleaseSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      currentDayNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      phasedReleaseState: Schema.optionalKey(PhasedReleaseStateSchema),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      totalPauseDuration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('appStoreVersionPhasedReleases'),
}).annotate({ identifier: 'AppStoreVersionPhasedRelease' })

export type AppStoreVersionPhasedRelease = Schema.Schema.Type<
  typeof AppStoreVersionPhasedReleaseSchema
>

export const AppStoreVersionPhasedReleaseCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({ phasedReleaseState: Schema.optionalKey(PhasedReleaseStateSchema) }),
    ),
    relationships: Schema.Struct({
      appStoreVersion: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreVersions') }),
      }),
    }),
    type: Schema.Literal('appStoreVersionPhasedReleases'),
  }),
}).annotate({ identifier: 'AppStoreVersionPhasedReleaseCreateRequest' })

export type AppStoreVersionPhasedReleaseCreateRequest = Schema.Schema.Type<
  typeof AppStoreVersionPhasedReleaseCreateRequestSchema
>

export const AppStoreVersionPhasedReleaseResponseSchema = Schema.Struct({
  data: AppStoreVersionPhasedReleaseSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppStoreVersionPhasedReleaseResponse' })

export type AppStoreVersionPhasedReleaseResponse = Schema.Schema.Type<
  typeof AppStoreVersionPhasedReleaseResponseSchema
>

export const AppStoreVersionPhasedReleaseUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({ phasedReleaseState: Schema.optionalKey(PhasedReleaseStateSchema) }),
    ),
    id: Schema.String,
    type: Schema.Literal('appStoreVersionPhasedReleases'),
  }),
}).annotate({ identifier: 'AppStoreVersionPhasedReleaseUpdateRequest' })

export type AppStoreVersionPhasedReleaseUpdateRequest = Schema.Schema.Type<
  typeof AppStoreVersionPhasedReleaseUpdateRequestSchema
>

export const RoutingAppCoverageSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      assetDeliveryState: Schema.optionalKey(AppMediaAssetStateSchema),
      fileName: Schema.optionalKey(Schema.String),
      fileSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      sourceFileChecksum: Schema.optionalKey(Schema.String),
      uploadOperations: Schema.optionalKey(Schema.Array(UploadOperationSchema)),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      appStoreVersion: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreVersions') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('routingAppCoverages'),
}).annotate({ identifier: 'RoutingAppCoverage' })

export type RoutingAppCoverage = Schema.Schema.Type<typeof RoutingAppCoverageSchema>

export const AppStoreVersionSubmissionSchema = Schema.Struct({
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      appStoreVersion: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreVersions') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('appStoreVersionSubmissions'),
}).annotate({ identifier: 'AppStoreVersionSubmission' })

export type AppStoreVersionSubmission = Schema.Schema.Type<typeof AppStoreVersionSubmissionSchema>

export const IdfaDeclarationSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      attributesActionWithPreviousAd: Schema.optionalKey(Schema.Boolean),
      attributesAppInstallationToPreviousAd: Schema.optionalKey(Schema.Boolean),
      honorsLimitedAdTracking: Schema.optionalKey(Schema.Boolean),
      servesAds: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      appStoreVersion: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreVersions') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('idfaDeclarations'),
}).annotate({ identifier: 'IdfaDeclaration' })

export type IdfaDeclaration = Schema.Schema.Type<typeof IdfaDeclarationSchema>

export const AppStoreVersionResponseSchema = Schema.Struct({
  data: AppStoreVersionSchema,
  included: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
}).annotate({ identifier: 'AppStoreVersionResponse' })

export type AppStoreVersionResponse = Schema.Schema.Type<typeof AppStoreVersionResponseSchema>

export const AppStoreVersionSubmissionCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    relationships: Schema.Struct({
      appStoreVersion: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreVersions') }),
      }),
    }),
    type: Schema.Literal('appStoreVersionSubmissions'),
  }),
}).annotate({ identifier: 'AppStoreVersionSubmissionCreateRequest' })

export type AppStoreVersionSubmissionCreateRequest = Schema.Schema.Type<
  typeof AppStoreVersionSubmissionCreateRequestSchema
>

export const AppStoreVersionSubmissionResponseSchema = Schema.Struct({
  data: AppStoreVersionSubmissionSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'AppStoreVersionSubmissionResponse' })

export type AppStoreVersionSubmissionResponse = Schema.Schema.Type<
  typeof AppStoreVersionSubmissionResponseSchema
>

export const AppStoreVersionUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        copyright: Schema.optionalKey(Schema.String),
        downloadable: Schema.optionalKey(Schema.Boolean),
        earliestReleaseDate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        releaseType: Schema.optionalKey(Schema.Literals(['MANUAL', 'AFTER_APPROVAL', 'SCHEDULED'])),
        usesIdfa: Schema.optionalKey(Schema.Boolean),
        versionString: Schema.optionalKey(Schema.String),
      }),
    ),
    id: Schema.String,
    relationships: Schema.optionalKey(
      Schema.Struct({
        build: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
            ),
          }),
        ),
      }),
    ),
    type: Schema.Literal('appStoreVersions'),
  }),
}).annotate({ identifier: 'AppStoreVersionUpdateRequest' })

export type AppStoreVersionUpdateRequest = Schema.Schema.Type<
  typeof AppStoreVersionUpdateRequestSchema
>

export const AppStoreVersionsResponseSchema = Schema.Struct({
  data: Schema.Array(AppStoreVersionSchema),
  included: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppStoreVersionsResponse' })

export type AppStoreVersionsResponse = Schema.Schema.Type<typeof AppStoreVersionsResponseSchema>

export const AppUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        availableInNewTerritories: Schema.optionalKey(Schema.Boolean),
        bundleId: Schema.optionalKey(Schema.String),
        contentRightsDeclaration: Schema.optionalKey(
          Schema.Literals(['DOES_NOT_USE_THIRD_PARTY_CONTENT', 'USES_THIRD_PARTY_CONTENT']),
        ),
        primaryLocale: Schema.optionalKey(Schema.String),
      }),
    ),
    id: Schema.String,
    relationships: Schema.optionalKey(
      Schema.Struct({
        availableTerritories: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({ id: Schema.String, type: Schema.Literal('territories') }),
              ),
            ),
          }),
        ),
        prices: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('appPrices') })),
            ),
          }),
        ),
      }),
    ),
    type: Schema.Literal('apps'),
  }),
}).annotate({ identifier: 'AppUpdateRequest' })

export type AppUpdateRequest = Schema.Schema.Type<typeof AppUpdateRequestSchema>

export const AppsResponseSchema = Schema.Struct({
  data: Schema.Array(AppSchema),
  included: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'AppsResponse' })

export type AppsResponse = Schema.Schema.Type<typeof AppsResponseSchema>

export const BetaAppLocalizationCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      feedbackEmail: Schema.optionalKey(Schema.String),
      locale: Schema.String,
      marketingUrl: Schema.optionalKey(Schema.String),
      privacyPolicyUrl: Schema.optionalKey(Schema.String),
      tvOsPrivacyPolicy: Schema.optionalKey(Schema.String),
    }),
    relationships: Schema.Struct({
      app: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
      }),
    }),
    type: Schema.Literal('betaAppLocalizations'),
  }),
}).annotate({ identifier: 'BetaAppLocalizationCreateRequest' })

export type BetaAppLocalizationCreateRequest = Schema.Schema.Type<
  typeof BetaAppLocalizationCreateRequestSchema
>

export const BetaAppLocalizationResponseSchema = Schema.Struct({
  data: BetaAppLocalizationSchema,
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'BetaAppLocalizationResponse' })

export type BetaAppLocalizationResponse = Schema.Schema.Type<
  typeof BetaAppLocalizationResponseSchema
>

export const BetaAppLocalizationUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        description: Schema.optionalKey(Schema.String),
        feedbackEmail: Schema.optionalKey(Schema.String),
        marketingUrl: Schema.optionalKey(Schema.String),
        privacyPolicyUrl: Schema.optionalKey(Schema.String),
        tvOsPrivacyPolicy: Schema.optionalKey(Schema.String),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('betaAppLocalizations'),
  }),
}).annotate({ identifier: 'BetaAppLocalizationUpdateRequest' })

export type BetaAppLocalizationUpdateRequest = Schema.Schema.Type<
  typeof BetaAppLocalizationUpdateRequestSchema
>

export const BetaAppLocalizationsResponseSchema = Schema.Struct({
  data: Schema.Array(BetaAppLocalizationSchema),
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BetaAppLocalizationsResponse' })

export type BetaAppLocalizationsResponse = Schema.Schema.Type<
  typeof BetaAppLocalizationsResponseSchema
>

export const BetaAppReviewDetailResponseSchema = Schema.Struct({
  data: BetaAppReviewDetailSchema,
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'BetaAppReviewDetailResponse' })

export type BetaAppReviewDetailResponse = Schema.Schema.Type<
  typeof BetaAppReviewDetailResponseSchema
>

export const BetaAppReviewDetailUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        contactEmail: Schema.optionalKey(Schema.String),
        contactFirstName: Schema.optionalKey(Schema.String),
        contactLastName: Schema.optionalKey(Schema.String),
        contactPhone: Schema.optionalKey(Schema.String),
        demoAccountName: Schema.optionalKey(Schema.String),
        demoAccountPassword: Schema.optionalKey(Schema.String),
        demoAccountRequired: Schema.optionalKey(Schema.Boolean),
        notes: Schema.optionalKey(Schema.String),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('betaAppReviewDetails'),
  }),
}).annotate({ identifier: 'BetaAppReviewDetailUpdateRequest' })

export type BetaAppReviewDetailUpdateRequest = Schema.Schema.Type<
  typeof BetaAppReviewDetailUpdateRequestSchema
>

export const BetaAppReviewDetailsResponseSchema = Schema.Struct({
  data: Schema.Array(BetaAppReviewDetailSchema),
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BetaAppReviewDetailsResponse' })

export type BetaAppReviewDetailsResponse = Schema.Schema.Type<
  typeof BetaAppReviewDetailsResponseSchema
>

export const BetaReviewStateSchema = Schema.Literals([
  'WAITING_FOR_REVIEW',
  'IN_REVIEW',
  'REJECTED',
  'APPROVED',
]).annotate({ identifier: 'BetaReviewState' })

export type BetaReviewState = Schema.Schema.Type<typeof BetaReviewStateSchema>

export const BetaAppReviewSubmissionSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({ betaReviewState: Schema.optionalKey(BetaReviewStateSchema) }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      build: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('betaAppReviewSubmissions'),
}).annotate({ identifier: 'BetaAppReviewSubmission' })

export type BetaAppReviewSubmission = Schema.Schema.Type<typeof BetaAppReviewSubmissionSchema>

export const BetaAppReviewSubmissionCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    relationships: Schema.Struct({
      build: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
      }),
    }),
    type: Schema.Literal('betaAppReviewSubmissions'),
  }),
}).annotate({ identifier: 'BetaAppReviewSubmissionCreateRequest' })

export type BetaAppReviewSubmissionCreateRequest = Schema.Schema.Type<
  typeof BetaAppReviewSubmissionCreateRequestSchema
>

export const BetaAppReviewSubmissionResponseSchema = Schema.Struct({
  data: BetaAppReviewSubmissionSchema,
  included: Schema.optionalKey(Schema.Array(BuildSchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'BetaAppReviewSubmissionResponse' })

export type BetaAppReviewSubmissionResponse = Schema.Schema.Type<
  typeof BetaAppReviewSubmissionResponseSchema
>

export const BetaAppReviewSubmissionsResponseSchema = Schema.Struct({
  data: Schema.Array(BetaAppReviewSubmissionSchema),
  included: Schema.optionalKey(Schema.Array(BuildSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BetaAppReviewSubmissionsResponse' })

export type BetaAppReviewSubmissionsResponse = Schema.Schema.Type<
  typeof BetaAppReviewSubmissionsResponseSchema
>

export const BetaBuildLocalizationSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      locale: Schema.optionalKey(Schema.String),
      whatsNew: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      build: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('betaBuildLocalizations'),
}).annotate({ identifier: 'BetaBuildLocalization' })

export type BetaBuildLocalization = Schema.Schema.Type<typeof BetaBuildLocalizationSchema>

export const BetaBuildLocalizationCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      locale: Schema.String,
      whatsNew: Schema.optionalKey(Schema.String),
    }),
    relationships: Schema.Struct({
      build: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
      }),
    }),
    type: Schema.Literal('betaBuildLocalizations'),
  }),
}).annotate({ identifier: 'BetaBuildLocalizationCreateRequest' })

export type BetaBuildLocalizationCreateRequest = Schema.Schema.Type<
  typeof BetaBuildLocalizationCreateRequestSchema
>

export const BetaBuildLocalizationResponseSchema = Schema.Struct({
  data: BetaBuildLocalizationSchema,
  included: Schema.optionalKey(Schema.Array(BuildSchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'BetaBuildLocalizationResponse' })

export type BetaBuildLocalizationResponse = Schema.Schema.Type<
  typeof BetaBuildLocalizationResponseSchema
>

export const BetaBuildLocalizationUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(Schema.Struct({ whatsNew: Schema.optionalKey(Schema.String) })),
    id: Schema.String,
    type: Schema.Literal('betaBuildLocalizations'),
  }),
}).annotate({ identifier: 'BetaBuildLocalizationUpdateRequest' })

export type BetaBuildLocalizationUpdateRequest = Schema.Schema.Type<
  typeof BetaBuildLocalizationUpdateRequestSchema
>

export const BetaBuildLocalizationsResponseSchema = Schema.Struct({
  data: Schema.Array(BetaBuildLocalizationSchema),
  included: Schema.optionalKey(Schema.Array(BuildSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BetaBuildLocalizationsResponse' })

export type BetaBuildLocalizationsResponse = Schema.Schema.Type<
  typeof BetaBuildLocalizationsResponseSchema
>

export const BetaGroupBetaTestersLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') })),
}).annotate({ identifier: 'BetaGroupBetaTestersLinkagesRequest' })

export type BetaGroupBetaTestersLinkagesRequest = Schema.Schema.Type<
  typeof BetaGroupBetaTestersLinkagesRequestSchema
>

export const BetaGroupBetaTestersLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BetaGroupBetaTestersLinkagesResponse' })

export type BetaGroupBetaTestersLinkagesResponse = Schema.Schema.Type<
  typeof BetaGroupBetaTestersLinkagesResponseSchema
>

export const BetaGroupBuildsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
}).annotate({ identifier: 'BetaGroupBuildsLinkagesRequest' })

export type BetaGroupBuildsLinkagesRequest = Schema.Schema.Type<
  typeof BetaGroupBuildsLinkagesRequestSchema
>

export const BetaGroupBuildsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BetaGroupBuildsLinkagesResponse' })

export type BetaGroupBuildsLinkagesResponse = Schema.Schema.Type<
  typeof BetaGroupBuildsLinkagesResponseSchema
>

export const BetaGroupCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      feedbackEnabled: Schema.optionalKey(Schema.Boolean),
      name: Schema.String,
      publicLinkEnabled: Schema.optionalKey(Schema.Boolean),
      publicLinkLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      publicLinkLimitEnabled: Schema.optionalKey(Schema.Boolean),
    }),
    relationships: Schema.Struct({
      app: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
      }),
      betaTesters: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') })),
          ),
        }),
      ),
      builds: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
          ),
        }),
      ),
    }),
    type: Schema.Literal('betaGroups'),
  }),
}).annotate({ identifier: 'BetaGroupCreateRequest' })

export type BetaGroupCreateRequest = Schema.Schema.Type<typeof BetaGroupCreateRequestSchema>

export const BetaInviteTypeSchema = Schema.Literals(['EMAIL', 'PUBLIC_LINK']).annotate({
  identifier: 'BetaInviteType',
})

export type BetaInviteType = Schema.Schema.Type<typeof BetaInviteTypeSchema>

export const BetaTesterSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
      firstName: Schema.optionalKey(Schema.String),
      inviteType: Schema.optionalKey(BetaInviteTypeSchema),
      lastName: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      apps: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      betaGroups: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaGroups') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      builds: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
    }),
  ),
  type: Schema.Literal('betaTesters'),
}).annotate({ identifier: 'BetaTester' })

export type BetaTester = Schema.Schema.Type<typeof BetaTesterSchema>

export const BetaGroupResponseSchema = Schema.Struct({
  data: BetaGroupSchema,
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([AppSchema, BuildSchema, BetaTesterSchema])),
  ),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'BetaGroupResponse' })

export type BetaGroupResponse = Schema.Schema.Type<typeof BetaGroupResponseSchema>

export const BetaGroupUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        feedbackEnabled: Schema.optionalKey(Schema.Boolean),
        name: Schema.optionalKey(Schema.String),
        publicLinkEnabled: Schema.optionalKey(Schema.Boolean),
        publicLinkLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        publicLinkLimitEnabled: Schema.optionalKey(Schema.Boolean),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('betaGroups'),
  }),
}).annotate({ identifier: 'BetaGroupUpdateRequest' })

export type BetaGroupUpdateRequest = Schema.Schema.Type<typeof BetaGroupUpdateRequestSchema>

export const BetaGroupsResponseSchema = Schema.Struct({
  data: Schema.Array(BetaGroupSchema),
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([AppSchema, BuildSchema, BetaTesterSchema])),
  ),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BetaGroupsResponse' })

export type BetaGroupsResponse = Schema.Schema.Type<typeof BetaGroupsResponseSchema>

export const BetaLicenseAgreementResponseSchema = Schema.Struct({
  data: BetaLicenseAgreementSchema,
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'BetaLicenseAgreementResponse' })

export type BetaLicenseAgreementResponse = Schema.Schema.Type<
  typeof BetaLicenseAgreementResponseSchema
>

export const BetaLicenseAgreementUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({ agreementText: Schema.optionalKey(Schema.String) }),
    ),
    id: Schema.String,
    type: Schema.Literal('betaLicenseAgreements'),
  }),
}).annotate({ identifier: 'BetaLicenseAgreementUpdateRequest' })

export type BetaLicenseAgreementUpdateRequest = Schema.Schema.Type<
  typeof BetaLicenseAgreementUpdateRequestSchema
>

export const BetaLicenseAgreementsResponseSchema = Schema.Struct({
  data: Schema.Array(BetaLicenseAgreementSchema),
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BetaLicenseAgreementsResponse' })

export type BetaLicenseAgreementsResponse = Schema.Schema.Type<
  typeof BetaLicenseAgreementsResponseSchema
>

export const BetaTesterAppsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
}).annotate({ identifier: 'BetaTesterAppsLinkagesRequest' })

export type BetaTesterAppsLinkagesRequest = Schema.Schema.Type<
  typeof BetaTesterAppsLinkagesRequestSchema
>

export const BetaTesterAppsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BetaTesterAppsLinkagesResponse' })

export type BetaTesterAppsLinkagesResponse = Schema.Schema.Type<
  typeof BetaTesterAppsLinkagesResponseSchema
>

export const BetaTesterBetaGroupsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaGroups') })),
}).annotate({ identifier: 'BetaTesterBetaGroupsLinkagesRequest' })

export type BetaTesterBetaGroupsLinkagesRequest = Schema.Schema.Type<
  typeof BetaTesterBetaGroupsLinkagesRequestSchema
>

export const BetaTesterBetaGroupsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaGroups') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BetaTesterBetaGroupsLinkagesResponse' })

export type BetaTesterBetaGroupsLinkagesResponse = Schema.Schema.Type<
  typeof BetaTesterBetaGroupsLinkagesResponseSchema
>

export const BetaTesterBuildsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
}).annotate({ identifier: 'BetaTesterBuildsLinkagesRequest' })

export type BetaTesterBuildsLinkagesRequest = Schema.Schema.Type<
  typeof BetaTesterBuildsLinkagesRequestSchema
>

export const BetaTesterBuildsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BetaTesterBuildsLinkagesResponse' })

export type BetaTesterBuildsLinkagesResponse = Schema.Schema.Type<
  typeof BetaTesterBuildsLinkagesResponseSchema
>

export const BetaTesterCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
      firstName: Schema.optionalKey(Schema.String),
      lastName: Schema.optionalKey(Schema.String),
    }),
    relationships: Schema.optionalKey(
      Schema.Struct({
        betaGroups: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({ id: Schema.String, type: Schema.Literal('betaGroups') }),
              ),
            ),
          }),
        ),
        builds: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
            ),
          }),
        ),
      }),
    ),
    type: Schema.Literal('betaTesters'),
  }),
}).annotate({ identifier: 'BetaTesterCreateRequest' })

export type BetaTesterCreateRequest = Schema.Schema.Type<typeof BetaTesterCreateRequestSchema>

export const BetaTesterInvitationSchema = Schema.Struct({
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('betaTesterInvitations'),
}).annotate({ identifier: 'BetaTesterInvitation' })

export type BetaTesterInvitation = Schema.Schema.Type<typeof BetaTesterInvitationSchema>

export const BetaTesterInvitationCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    relationships: Schema.Struct({
      app: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
      }),
      betaTester: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') }),
      }),
    }),
    type: Schema.Literal('betaTesterInvitations'),
  }),
}).annotate({ identifier: 'BetaTesterInvitationCreateRequest' })

export type BetaTesterInvitationCreateRequest = Schema.Schema.Type<
  typeof BetaTesterInvitationCreateRequestSchema
>

export const BetaTesterInvitationResponseSchema = Schema.Struct({
  data: BetaTesterInvitationSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'BetaTesterInvitationResponse' })

export type BetaTesterInvitationResponse = Schema.Schema.Type<
  typeof BetaTesterInvitationResponseSchema
>

export const BetaTesterResponseSchema = Schema.Struct({
  data: BetaTesterSchema,
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([AppSchema, BetaGroupSchema, BuildSchema])),
  ),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'BetaTesterResponse' })

export type BetaTesterResponse = Schema.Schema.Type<typeof BetaTesterResponseSchema>

export const BetaTestersResponseSchema = Schema.Struct({
  data: Schema.Array(BetaTesterSchema),
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([AppSchema, BetaGroupSchema, BuildSchema])),
  ),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BetaTestersResponse' })

export type BetaTestersResponse = Schema.Schema.Type<typeof BetaTestersResponseSchema>

export const BuildAppEncryptionDeclarationLinkageRequestSchema = Schema.Struct({
  data: Schema.Struct({ id: Schema.String, type: Schema.Literal('appEncryptionDeclarations') }),
}).annotate({ identifier: 'BuildAppEncryptionDeclarationLinkageRequest' })

export type BuildAppEncryptionDeclarationLinkageRequest = Schema.Schema.Type<
  typeof BuildAppEncryptionDeclarationLinkageRequestSchema
>

export const BuildAppEncryptionDeclarationLinkageResponseSchema = Schema.Struct({
  data: Schema.Struct({ id: Schema.String, type: Schema.Literal('appEncryptionDeclarations') }),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'BuildAppEncryptionDeclarationLinkageResponse' })

export type BuildAppEncryptionDeclarationLinkageResponse = Schema.Schema.Type<
  typeof BuildAppEncryptionDeclarationLinkageResponseSchema
>

export const ExternalBetaStateSchema = Schema.Literals([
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
]).annotate({ identifier: 'ExternalBetaState' })

export type ExternalBetaState = Schema.Schema.Type<typeof ExternalBetaStateSchema>

export const InternalBetaStateSchema = Schema.Literals([
  'PROCESSING',
  'PROCESSING_EXCEPTION',
  'MISSING_EXPORT_COMPLIANCE',
  'READY_FOR_BETA_TESTING',
  'IN_BETA_TESTING',
  'EXPIRED',
  'IN_EXPORT_COMPLIANCE_REVIEW',
]).annotate({ identifier: 'InternalBetaState' })

export type InternalBetaState = Schema.Schema.Type<typeof InternalBetaStateSchema>

export const BuildBetaDetailSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      autoNotifyEnabled: Schema.optionalKey(Schema.Boolean),
      externalBuildState: Schema.optionalKey(ExternalBetaStateSchema),
      internalBuildState: Schema.optionalKey(InternalBetaStateSchema),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      build: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    }),
  ),
  type: Schema.Literal('buildBetaDetails'),
}).annotate({ identifier: 'BuildBetaDetail' })

export type BuildBetaDetail = Schema.Schema.Type<typeof BuildBetaDetailSchema>

export const BuildBetaDetailResponseSchema = Schema.Struct({
  data: BuildBetaDetailSchema,
  included: Schema.optionalKey(Schema.Array(BuildSchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'BuildBetaDetailResponse' })

export type BuildBetaDetailResponse = Schema.Schema.Type<typeof BuildBetaDetailResponseSchema>

export const BuildBetaDetailUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({ autoNotifyEnabled: Schema.optionalKey(Schema.Boolean) }),
    ),
    id: Schema.String,
    type: Schema.Literal('buildBetaDetails'),
  }),
}).annotate({ identifier: 'BuildBetaDetailUpdateRequest' })

export type BuildBetaDetailUpdateRequest = Schema.Schema.Type<
  typeof BuildBetaDetailUpdateRequestSchema
>

export const BuildBetaDetailsResponseSchema = Schema.Struct({
  data: Schema.Array(BuildBetaDetailSchema),
  included: Schema.optionalKey(Schema.Array(BuildSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BuildBetaDetailsResponse' })

export type BuildBetaDetailsResponse = Schema.Schema.Type<typeof BuildBetaDetailsResponseSchema>

export const BuildBetaGroupsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaGroups') })),
}).annotate({ identifier: 'BuildBetaGroupsLinkagesRequest' })

export type BuildBetaGroupsLinkagesRequest = Schema.Schema.Type<
  typeof BuildBetaGroupsLinkagesRequestSchema
>

export const BuildBetaNotificationSchema = Schema.Struct({
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('buildBetaNotifications'),
}).annotate({ identifier: 'BuildBetaNotification' })

export type BuildBetaNotification = Schema.Schema.Type<typeof BuildBetaNotificationSchema>

export const BuildBetaNotificationCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    relationships: Schema.Struct({
      build: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
      }),
    }),
    type: Schema.Literal('buildBetaNotifications'),
  }),
}).annotate({ identifier: 'BuildBetaNotificationCreateRequest' })

export type BuildBetaNotificationCreateRequest = Schema.Schema.Type<
  typeof BuildBetaNotificationCreateRequestSchema
>

export const BuildBetaNotificationResponseSchema = Schema.Struct({
  data: BuildBetaNotificationSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'BuildBetaNotificationResponse' })

export type BuildBetaNotificationResponse = Schema.Schema.Type<
  typeof BuildBetaNotificationResponseSchema
>

export const IconAssetTypeSchema = Schema.Literals([
  'APP_STORE',
  'MESSAGES_APP_STORE',
  'WATCH_APP_STORE',
  'TV_OS_HOME_SCREEN',
  'TV_OS_TOP_SHELF',
]).annotate({ identifier: 'IconAssetType' })

export type IconAssetType = Schema.Schema.Type<typeof IconAssetTypeSchema>

export const BuildIconSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      iconAsset: Schema.optionalKey(ImageAssetSchema),
      iconType: Schema.optionalKey(IconAssetTypeSchema),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('buildIcons'),
}).annotate({ identifier: 'BuildIcon' })

export type BuildIcon = Schema.Schema.Type<typeof BuildIconSchema>

export const BuildIconsResponseSchema = Schema.Struct({
  data: Schema.Array(BuildIconSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BuildIconsResponse' })

export type BuildIconsResponse = Schema.Schema.Type<typeof BuildIconsResponseSchema>

export const BuildIndividualTestersLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') })),
}).annotate({ identifier: 'BuildIndividualTestersLinkagesRequest' })

export type BuildIndividualTestersLinkagesRequest = Schema.Schema.Type<
  typeof BuildIndividualTestersLinkagesRequestSchema
>

export const BuildIndividualTestersLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BuildIndividualTestersLinkagesResponse' })

export type BuildIndividualTestersLinkagesResponse = Schema.Schema.Type<
  typeof BuildIndividualTestersLinkagesResponseSchema
>

export const DiagnosticSignatureSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      diagnosticType: Schema.optionalKey(Schema.Literal('DISK_WRITES')),
      signature: Schema.optionalKey(Schema.String),
      weight: Schema.optionalKey(Schema.Number),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('diagnosticSignatures'),
}).annotate({ identifier: 'DiagnosticSignature' })

export type DiagnosticSignature = Schema.Schema.Type<typeof DiagnosticSignatureSchema>

export const BuildResponseSchema = Schema.Struct({
  data: BuildSchema,
  included: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
}).annotate({ identifier: 'BuildResponse' })

export type BuildResponse = Schema.Schema.Type<typeof BuildResponseSchema>

export const BuildUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        expired: Schema.optionalKey(Schema.Boolean),
        usesNonExemptEncryption: Schema.optionalKey(Schema.Boolean),
      }),
    ),
    id: Schema.String,
    relationships: Schema.optionalKey(
      Schema.Struct({
        appEncryptionDeclaration: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Struct({
                id: Schema.String,
                type: Schema.Literal('appEncryptionDeclarations'),
              }),
            ),
          }),
        ),
      }),
    ),
    type: Schema.Literal('builds'),
  }),
}).annotate({ identifier: 'BuildUpdateRequest' })

export type BuildUpdateRequest = Schema.Schema.Type<typeof BuildUpdateRequestSchema>

export const BuildsResponseSchema = Schema.Struct({
  data: Schema.Array(BuildSchema),
  included: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BuildsResponse' })

export type BuildsResponse = Schema.Schema.Type<typeof BuildsResponseSchema>

export const BundleIdPlatformSchema = Schema.Literals(['IOS', 'MAC_OS']).annotate({
  identifier: 'BundleIdPlatform',
})

export type BundleIdPlatform = Schema.Schema.Type<typeof BundleIdPlatformSchema>

export const BundleIdSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      identifier: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      platform: Schema.optionalKey(BundleIdPlatformSchema),
      seedId: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      bundleIdCapabilities: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('bundleIdCapabilities') }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      profiles: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('profiles') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
    }),
  ),
  type: Schema.Literal('bundleIds'),
}).annotate({ identifier: 'BundleId' })

export type BundleId = Schema.Schema.Type<typeof BundleIdSchema>

export const CapabilityTypeSchema = Schema.Literals([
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
]).annotate({ identifier: 'CapabilityType' })

export type CapabilityType = Schema.Schema.Type<typeof CapabilityTypeSchema>

export const CapabilityOptionSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  enabledByDefault: Schema.optionalKey(Schema.Boolean),
  key: Schema.optionalKey(
    Schema.Literals([
      'XCODE_5',
      'XCODE_6',
      'COMPLETE_PROTECTION',
      'PROTECTED_UNLESS_OPEN',
      'PROTECTED_UNTIL_FIRST_USER_AUTH',
      'PRIMARY_APP_CONSENT',
    ]),
  ),
  name: Schema.optionalKey(Schema.String),
  supportsWildcard: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'CapabilityOption' })

export type CapabilityOption = Schema.Schema.Type<typeof CapabilityOptionSchema>

export const CapabilitySettingSchema = Schema.Struct({
  allowedInstances: Schema.optionalKey(Schema.Literals(['ENTRY', 'SINGLE', 'MULTIPLE'])),
  description: Schema.optionalKey(Schema.String),
  enabledByDefault: Schema.optionalKey(Schema.Boolean),
  key: Schema.optionalKey(
    Schema.Literals([
      'ICLOUD_VERSION',
      'DATA_PROTECTION_PERMISSION_LEVEL',
      'APPLE_ID_AUTH_APP_CONSENT',
    ]),
  ),
  minInstances: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.optionalKey(Schema.String),
  options: Schema.optionalKey(Schema.Array(CapabilityOptionSchema)),
  visible: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'CapabilitySetting' })

export type CapabilitySetting = Schema.Schema.Type<typeof CapabilitySettingSchema>

export const BundleIdCapabilitySchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      capabilityType: Schema.optionalKey(CapabilityTypeSchema),
      settings: Schema.optionalKey(Schema.Array(CapabilitySettingSchema)),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('bundleIdCapabilities'),
}).annotate({ identifier: 'BundleIdCapability' })

export type BundleIdCapability = Schema.Schema.Type<typeof BundleIdCapabilitySchema>

export const BundleIdCapabilitiesResponseSchema = Schema.Struct({
  data: Schema.Array(BundleIdCapabilitySchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BundleIdCapabilitiesResponse' })

export type BundleIdCapabilitiesResponse = Schema.Schema.Type<
  typeof BundleIdCapabilitiesResponseSchema
>

export const BundleIdCapabilityCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      capabilityType: CapabilityTypeSchema,
      settings: Schema.optionalKey(Schema.Array(CapabilitySettingSchema)),
    }),
    relationships: Schema.Struct({
      bundleId: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('bundleIds') }),
      }),
    }),
    type: Schema.Literal('bundleIdCapabilities'),
  }),
}).annotate({ identifier: 'BundleIdCapabilityCreateRequest' })

export type BundleIdCapabilityCreateRequest = Schema.Schema.Type<
  typeof BundleIdCapabilityCreateRequestSchema
>

export const BundleIdCapabilityResponseSchema = Schema.Struct({
  data: BundleIdCapabilitySchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'BundleIdCapabilityResponse' })

export type BundleIdCapabilityResponse = Schema.Schema.Type<typeof BundleIdCapabilityResponseSchema>

export const BundleIdCapabilityUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        capabilityType: Schema.optionalKey(CapabilityTypeSchema),
        settings: Schema.optionalKey(Schema.Array(CapabilitySettingSchema)),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('bundleIdCapabilities'),
  }),
}).annotate({ identifier: 'BundleIdCapabilityUpdateRequest' })

export type BundleIdCapabilityUpdateRequest = Schema.Schema.Type<
  typeof BundleIdCapabilityUpdateRequestSchema
>

export const BundleIdCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      identifier: Schema.String,
      name: Schema.String,
      platform: BundleIdPlatformSchema,
      seedId: Schema.optionalKey(Schema.String),
    }),
    type: Schema.Literal('bundleIds'),
  }),
}).annotate({ identifier: 'BundleIdCreateRequest' })

export type BundleIdCreateRequest = Schema.Schema.Type<typeof BundleIdCreateRequestSchema>

export const ProfileSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      createdDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      expirationDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      platform: Schema.optionalKey(BundleIdPlatformSchema),
      profileContent: Schema.optionalKey(Schema.String),
      profileState: Schema.optionalKey(Schema.Literals(['ACTIVE', 'INVALID'])),
      profileType: Schema.optionalKey(
        Schema.Literals([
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
      uuid: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      bundleId: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ id: Schema.String, type: Schema.Literal('bundleIds') }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
      certificates: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ id: Schema.String, type: Schema.Literal('certificates') }),
            ),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
      devices: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('devices') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
    }),
  ),
  type: Schema.Literal('profiles'),
}).annotate({ identifier: 'Profile' })

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const BundleIdResponseSchema = Schema.Struct({
  data: BundleIdSchema,
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([ProfileSchema, BundleIdCapabilitySchema, AppSchema])),
  ),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'BundleIdResponse' })

export type BundleIdResponse = Schema.Schema.Type<typeof BundleIdResponseSchema>

export const BundleIdUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    id: Schema.String,
    type: Schema.Literal('bundleIds'),
  }),
}).annotate({ identifier: 'BundleIdUpdateRequest' })

export type BundleIdUpdateRequest = Schema.Schema.Type<typeof BundleIdUpdateRequestSchema>

export const BundleIdsResponseSchema = Schema.Struct({
  data: Schema.Array(BundleIdSchema),
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([ProfileSchema, BundleIdCapabilitySchema, AppSchema])),
  ),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'BundleIdsResponse' })

export type BundleIdsResponse = Schema.Schema.Type<typeof BundleIdsResponseSchema>

export const CertificateTypeSchema = Schema.Literals([
  'IOS_DEVELOPMENT',
  'IOS_DISTRIBUTION',
  'MAC_APP_DISTRIBUTION',
  'MAC_INSTALLER_DISTRIBUTION',
  'MAC_APP_DEVELOPMENT',
  'DEVELOPER_ID_KEXT',
  'DEVELOPER_ID_APPLICATION',
  'DEVELOPMENT',
  'DISTRIBUTION',
]).annotate({ identifier: 'CertificateType' })

export type CertificateType = Schema.Schema.Type<typeof CertificateTypeSchema>

export const CertificateSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      certificateContent: Schema.optionalKey(Schema.String),
      certificateType: Schema.optionalKey(CertificateTypeSchema),
      displayName: Schema.optionalKey(Schema.String),
      expirationDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      platform: Schema.optionalKey(BundleIdPlatformSchema),
      serialNumber: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('certificates'),
}).annotate({ identifier: 'Certificate' })

export type Certificate = Schema.Schema.Type<typeof CertificateSchema>

export const CertificateCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      certificateType: CertificateTypeSchema,
      csrContent: Schema.String,
    }),
    type: Schema.Literal('certificates'),
  }),
}).annotate({ identifier: 'CertificateCreateRequest' })

export type CertificateCreateRequest = Schema.Schema.Type<typeof CertificateCreateRequestSchema>

export const CertificateResponseSchema = Schema.Struct({
  data: CertificateSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'CertificateResponse' })

export type CertificateResponse = Schema.Schema.Type<typeof CertificateResponseSchema>

export const CertificatesResponseSchema = Schema.Struct({
  data: Schema.Array(CertificateSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'CertificatesResponse' })

export type CertificatesResponse = Schema.Schema.Type<typeof CertificatesResponseSchema>

export const DeviceSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      addedDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      deviceClass: Schema.optionalKey(
        Schema.Literals(['APPLE_WATCH', 'IPAD', 'IPHONE', 'IPOD', 'APPLE_TV', 'MAC']),
      ),
      model: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      platform: Schema.optionalKey(BundleIdPlatformSchema),
      status: Schema.optionalKey(Schema.Literals(['ENABLED', 'DISABLED'])),
      udid: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('devices'),
}).annotate({ identifier: 'Device' })

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const DeviceCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      name: Schema.String,
      platform: BundleIdPlatformSchema,
      udid: Schema.String,
    }),
    type: Schema.Literal('devices'),
  }),
}).annotate({ identifier: 'DeviceCreateRequest' })

export type DeviceCreateRequest = Schema.Schema.Type<typeof DeviceCreateRequestSchema>

export const DeviceResponseSchema = Schema.Struct({
  data: DeviceSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'DeviceResponse' })

export type DeviceResponse = Schema.Schema.Type<typeof DeviceResponseSchema>

export const DeviceUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        status: Schema.optionalKey(Schema.Literals(['ENABLED', 'DISABLED'])),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('devices'),
  }),
}).annotate({ identifier: 'DeviceUpdateRequest' })

export type DeviceUpdateRequest = Schema.Schema.Type<typeof DeviceUpdateRequestSchema>

export const DevicesResponseSchema = Schema.Struct({
  data: Schema.Array(DeviceSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'DevicesResponse' })

export type DevicesResponse = Schema.Schema.Type<typeof DevicesResponseSchema>

export const DiagnosticLogSchema = Schema.Struct({
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('diagnosticLogs'),
}).annotate({ identifier: 'DiagnosticLog' })

export type DiagnosticLog = Schema.Schema.Type<typeof DiagnosticLogSchema>

export const DiagnosticLogsResponseSchema = Schema.Struct({
  data: Schema.Array(DiagnosticLogSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'DiagnosticLogsResponse' })

export type DiagnosticLogsResponse = Schema.Schema.Type<typeof DiagnosticLogsResponseSchema>

export const DiagnosticSignaturesResponseSchema = Schema.Struct({
  data: Schema.Array(DiagnosticSignatureSchema),
  included: Schema.optionalKey(Schema.Array(DiagnosticLogSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'DiagnosticSignaturesResponse' })

export type DiagnosticSignaturesResponse = Schema.Schema.Type<
  typeof DiagnosticSignaturesResponseSchema
>

export const EndUserLicenseAgreementCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({ agreementText: Schema.String }),
    relationships: Schema.Struct({
      app: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') }),
      }),
      territories: Schema.Struct({
        data: Schema.Array(
          Schema.Struct({ id: Schema.String, type: Schema.Literal('territories') }),
        ),
      }),
    }),
    type: Schema.Literal('endUserLicenseAgreements'),
  }),
}).annotate({ identifier: 'EndUserLicenseAgreementCreateRequest' })

export type EndUserLicenseAgreementCreateRequest = Schema.Schema.Type<
  typeof EndUserLicenseAgreementCreateRequestSchema
>

export const EndUserLicenseAgreementResponseSchema = Schema.Struct({
  data: EndUserLicenseAgreementSchema,
  included: Schema.optionalKey(Schema.Array(TerritorySchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'EndUserLicenseAgreementResponse' })

export type EndUserLicenseAgreementResponse = Schema.Schema.Type<
  typeof EndUserLicenseAgreementResponseSchema
>

export const EndUserLicenseAgreementUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({ agreementText: Schema.optionalKey(Schema.String) }),
    ),
    id: Schema.String,
    relationships: Schema.optionalKey(
      Schema.Struct({
        territories: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({ id: Schema.String, type: Schema.Literal('territories') }),
              ),
            ),
          }),
        ),
      }),
    ),
    type: Schema.Literal('endUserLicenseAgreements'),
  }),
}).annotate({ identifier: 'EndUserLicenseAgreementUpdateRequest' })

export type EndUserLicenseAgreementUpdateRequest = Schema.Schema.Type<
  typeof EndUserLicenseAgreementUpdateRequestSchema
>

export const ErrorResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.String,
        detail: Schema.String,
        id: Schema.optionalKey(Schema.String),
        source: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({ pointer: Schema.optionalKey(Schema.String) }),
            Schema.Struct({ parameter: Schema.optionalKey(Schema.String) }),
          ]),
        ),
        status: Schema.String,
        title: Schema.String,
      }),
    ),
  ),
}).annotate({ identifier: 'ErrorResponse' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({ id: Schema.String, type: Schema.Literal('gameCenterEnabledVersions') }),
  ),
}).annotate({ identifier: 'GameCenterEnabledVersionCompatibleVersionsLinkagesRequest' })

export type GameCenterEnabledVersionCompatibleVersionsLinkagesRequest = Schema.Schema.Type<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema
>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({ id: Schema.String, type: Schema.Literal('gameCenterEnabledVersions') }),
  ),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'GameCenterEnabledVersionCompatibleVersionsLinkagesResponse' })

export type GameCenterEnabledVersionCompatibleVersionsLinkagesResponse = Schema.Schema.Type<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema
>

export const GameCenterEnabledVersionsResponseSchema = Schema.Struct({
  data: Schema.Array(GameCenterEnabledVersionSchema),
  included: Schema.optionalKey(Schema.Array(GameCenterEnabledVersionSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'GameCenterEnabledVersionsResponse' })

export type GameCenterEnabledVersionsResponse = Schema.Schema.Type<
  typeof GameCenterEnabledVersionsResponseSchema
>

export const IdfaDeclarationCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      attributesActionWithPreviousAd: Schema.Boolean,
      attributesAppInstallationToPreviousAd: Schema.Boolean,
      honorsLimitedAdTracking: Schema.Boolean,
      servesAds: Schema.Boolean,
    }),
    relationships: Schema.Struct({
      appStoreVersion: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreVersions') }),
      }),
    }),
    type: Schema.Literal('idfaDeclarations'),
  }),
}).annotate({ identifier: 'IdfaDeclarationCreateRequest' })

export type IdfaDeclarationCreateRequest = Schema.Schema.Type<
  typeof IdfaDeclarationCreateRequestSchema
>

export const IdfaDeclarationResponseSchema = Schema.Struct({
  data: IdfaDeclarationSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'IdfaDeclarationResponse' })

export type IdfaDeclarationResponse = Schema.Schema.Type<typeof IdfaDeclarationResponseSchema>

export const IdfaDeclarationUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        attributesActionWithPreviousAd: Schema.optionalKey(Schema.Boolean),
        attributesAppInstallationToPreviousAd: Schema.optionalKey(Schema.Boolean),
        honorsLimitedAdTracking: Schema.optionalKey(Schema.Boolean),
        servesAds: Schema.optionalKey(Schema.Boolean),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('idfaDeclarations'),
  }),
}).annotate({ identifier: 'IdfaDeclarationUpdateRequest' })

export type IdfaDeclarationUpdateRequest = Schema.Schema.Type<
  typeof IdfaDeclarationUpdateRequestSchema
>

export const InAppPurchaseResponseSchema = Schema.Struct({
  data: InAppPurchaseSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'InAppPurchaseResponse' })

export type InAppPurchaseResponse = Schema.Schema.Type<typeof InAppPurchaseResponseSchema>

export const InAppPurchasesResponseSchema = Schema.Struct({
  data: Schema.Array(InAppPurchaseSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'InAppPurchasesResponse' })

export type InAppPurchasesResponse = Schema.Schema.Type<typeof InAppPurchasesResponseSchema>

export const PerfPowerMetricsResponseSchema = Schema.Struct({
  data: Schema.Array(PerfPowerMetricSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'PerfPowerMetricsResponse' })

export type PerfPowerMetricsResponse = Schema.Schema.Type<typeof PerfPowerMetricsResponseSchema>

export const PreReleaseVersionsResponseSchema = Schema.Struct({
  data: Schema.Array(PrereleaseVersionSchema),
  included: Schema.optionalKey(Schema.Array(Schema.Union([BuildSchema, AppSchema]))),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'PreReleaseVersionsResponse' })

export type PreReleaseVersionsResponse = Schema.Schema.Type<typeof PreReleaseVersionsResponseSchema>

export const PrereleaseVersionResponseSchema = Schema.Struct({
  data: PrereleaseVersionSchema,
  included: Schema.optionalKey(Schema.Array(Schema.Union([BuildSchema, AppSchema]))),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'PrereleaseVersionResponse' })

export type PrereleaseVersionResponse = Schema.Schema.Type<typeof PrereleaseVersionResponseSchema>

export const ProfileCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      name: Schema.String,
      profileType: Schema.Literals([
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
    relationships: Schema.Struct({
      bundleId: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('bundleIds') }),
      }),
      certificates: Schema.Struct({
        data: Schema.Array(
          Schema.Struct({ id: Schema.String, type: Schema.Literal('certificates') }),
        ),
      }),
      devices: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('devices') })),
          ),
        }),
      ),
    }),
    type: Schema.Literal('profiles'),
  }),
}).annotate({ identifier: 'ProfileCreateRequest' })

export type ProfileCreateRequest = Schema.Schema.Type<typeof ProfileCreateRequestSchema>

export const ProfileResponseSchema = Schema.Struct({
  data: ProfileSchema,
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([BundleIdSchema, DeviceSchema, CertificateSchema])),
  ),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'ProfileResponse' })

export type ProfileResponse = Schema.Schema.Type<typeof ProfileResponseSchema>

export const ProfilesResponseSchema = Schema.Struct({
  data: Schema.Array(ProfileSchema),
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([BundleIdSchema, DeviceSchema, CertificateSchema])),
  ),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'ProfilesResponse' })

export type ProfilesResponse = Schema.Schema.Type<typeof ProfilesResponseSchema>

export const RoutingAppCoverageCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      fileName: Schema.String,
      fileSize: Schema.Number.check(Schema.isInt()),
    }),
    relationships: Schema.Struct({
      appStoreVersion: Schema.Struct({
        data: Schema.Struct({ id: Schema.String, type: Schema.Literal('appStoreVersions') }),
      }),
    }),
    type: Schema.Literal('routingAppCoverages'),
  }),
}).annotate({ identifier: 'RoutingAppCoverageCreateRequest' })

export type RoutingAppCoverageCreateRequest = Schema.Schema.Type<
  typeof RoutingAppCoverageCreateRequestSchema
>

export const RoutingAppCoverageResponseSchema = Schema.Struct({
  data: RoutingAppCoverageSchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'RoutingAppCoverageResponse' })

export type RoutingAppCoverageResponse = Schema.Schema.Type<typeof RoutingAppCoverageResponseSchema>

export const RoutingAppCoverageUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        sourceFileChecksum: Schema.optionalKey(Schema.String),
        uploaded: Schema.optionalKey(Schema.Boolean),
      }),
    ),
    id: Schema.String,
    type: Schema.Literal('routingAppCoverages'),
  }),
}).annotate({ identifier: 'RoutingAppCoverageUpdateRequest' })

export type RoutingAppCoverageUpdateRequest = Schema.Schema.Type<
  typeof RoutingAppCoverageUpdateRequestSchema
>

export const TerritoriesResponseSchema = Schema.Struct({
  data: Schema.Array(TerritorySchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'TerritoriesResponse' })

export type TerritoriesResponse = Schema.Schema.Type<typeof TerritoriesResponseSchema>

export const TerritoryResponseSchema = Schema.Struct({
  data: TerritorySchema,
  links: DocumentLinksSchema,
}).annotate({ identifier: 'TerritoryResponse' })

export type TerritoryResponse = Schema.Schema.Type<typeof TerritoryResponseSchema>

export const UserRoleSchema = Schema.Literals([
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
]).annotate({ identifier: 'UserRole' })

export type UserRole = Schema.Schema.Type<typeof UserRoleSchema>

export const UserSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      allAppsVisible: Schema.optionalKey(Schema.Boolean),
      firstName: Schema.optionalKey(Schema.String),
      lastName: Schema.optionalKey(Schema.String),
      provisioningAllowed: Schema.optionalKey(Schema.Boolean),
      roles: Schema.optionalKey(Schema.Array(UserRoleSchema)),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      visibleApps: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
    }),
  ),
  type: Schema.Literal('users'),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserInvitationSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Struct({
      allAppsVisible: Schema.optionalKey(Schema.Boolean),
      email: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
      expirationDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      firstName: Schema.optionalKey(Schema.String),
      lastName: Schema.optionalKey(Schema.String),
      provisioningAllowed: Schema.optionalKey(Schema.Boolean),
      roles: Schema.optionalKey(Schema.Array(UserRoleSchema)),
    }),
  ),
  id: Schema.String,
  links: ResourceLinksSchema,
  relationships: Schema.optionalKey(
    Schema.Struct({
      visibleApps: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              related: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(Schema.String),
            }),
          ),
          meta: Schema.optionalKey(PagingInformationSchema),
        }),
      ),
    }),
  ),
  type: Schema.Literal('userInvitations'),
}).annotate({ identifier: 'UserInvitation' })

export type UserInvitation = Schema.Schema.Type<typeof UserInvitationSchema>

export const UserInvitationCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      allAppsVisible: Schema.optionalKey(Schema.Boolean),
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
      firstName: Schema.String,
      lastName: Schema.String,
      provisioningAllowed: Schema.optionalKey(Schema.Boolean),
      roles: Schema.Array(UserRoleSchema),
    }),
    relationships: Schema.optionalKey(
      Schema.Struct({
        visibleApps: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
            ),
          }),
        ),
      }),
    ),
    type: Schema.Literal('userInvitations'),
  }),
}).annotate({ identifier: 'UserInvitationCreateRequest' })

export type UserInvitationCreateRequest = Schema.Schema.Type<
  typeof UserInvitationCreateRequestSchema
>

export const UserInvitationResponseSchema = Schema.Struct({
  data: UserInvitationSchema,
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'UserInvitationResponse' })

export type UserInvitationResponse = Schema.Schema.Type<typeof UserInvitationResponseSchema>

export const UserInvitationsResponseSchema = Schema.Struct({
  data: Schema.Array(UserInvitationSchema),
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'UserInvitationsResponse' })

export type UserInvitationsResponse = Schema.Schema.Type<typeof UserInvitationsResponseSchema>

export const UserResponseSchema = Schema.Struct({
  data: UserSchema,
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: DocumentLinksSchema,
}).annotate({ identifier: 'UserResponse' })

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const UserUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({
        allAppsVisible: Schema.optionalKey(Schema.Boolean),
        provisioningAllowed: Schema.optionalKey(Schema.Boolean),
        roles: Schema.optionalKey(Schema.Array(UserRoleSchema)),
      }),
    ),
    id: Schema.String,
    relationships: Schema.optionalKey(
      Schema.Struct({
        visibleApps: Schema.optionalKey(
          Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
            ),
          }),
        ),
      }),
    ),
    type: Schema.Literal('users'),
  }),
}).annotate({ identifier: 'UserUpdateRequest' })

export type UserUpdateRequest = Schema.Schema.Type<typeof UserUpdateRequestSchema>

export const UserVisibleAppsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
}).annotate({ identifier: 'UserVisibleAppsLinkagesRequest' })

export type UserVisibleAppsLinkagesRequest = Schema.Schema.Type<
  typeof UserVisibleAppsLinkagesRequestSchema
>

export const UserVisibleAppsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'UserVisibleAppsLinkagesResponse' })

export type UserVisibleAppsLinkagesResponse = Schema.Schema.Type<
  typeof UserVisibleAppsLinkagesResponseSchema
>

export const UsersResponseSchema = Schema.Struct({
  data: Schema.Array(UserSchema),
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
}).annotate({ identifier: 'UsersResponse' })

export type UsersResponse = Schema.Schema.Type<typeof UsersResponseSchema>

export const ItcBearerTokenSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
