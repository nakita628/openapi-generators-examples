import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const KidsAgeBandSchema = Schema.Literals([
  'FIVE_AND_UNDER',
  'SIX_TO_EIGHT',
  'NINE_TO_ELEVEN',
])

export type KidsAgeBand = Schema.Schema.Type<typeof KidsAgeBandSchema>

export const ResourceLinksSchema = Schema.Struct({ self: Schema.String })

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
})

export type AgeRatingDeclaration = Schema.Schema.Type<typeof AgeRatingDeclarationSchema>

export const DocumentLinksSchema = Schema.Struct({ self: Schema.String })

export type DocumentLinks = Schema.Schema.Type<typeof DocumentLinksSchema>

export const AgeRatingDeclarationResponseSchema = Schema.Struct({
  data: AgeRatingDeclarationSchema,
  links: DocumentLinksSchema,
})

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
})

export type AgeRatingDeclarationUpdateRequest = Schema.Schema.Type<
  typeof AgeRatingDeclarationUpdateRequestSchema
>

export const PagingInformationSchema = Schema.Struct({
  paging: Schema.Struct({
    limit: Schema.Number.check(Schema.isInt()),
    total: Schema.Number.check(Schema.isInt()),
  }),
})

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
})

export type App = Schema.Schema.Type<typeof AppSchema>

export const AppBetaTestersLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') })),
})

export type AppBetaTestersLinkagesRequest = Schema.Schema.Type<
  typeof AppBetaTestersLinkagesRequestSchema
>

export const PlatformSchema = Schema.Literals(['IOS', 'MAC_OS', 'TV_OS'])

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
})

export type AppCategory = Schema.Schema.Type<typeof AppCategorySchema>

export const PagedDocumentLinksSchema = Schema.Struct({
  first: Schema.optionalKey(Schema.String),
  next: Schema.optionalKey(Schema.String),
  self: Schema.String,
})

export type PagedDocumentLinks = Schema.Schema.Type<typeof PagedDocumentLinksSchema>

export const AppCategoriesResponseSchema = Schema.Struct({
  data: Schema.Array(AppCategorySchema),
  included: Schema.optionalKey(Schema.Array(Schema.Union([AppCategorySchema, AppCategorySchema]))),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type AppCategoriesResponse = Schema.Schema.Type<typeof AppCategoriesResponseSchema>

export const AppCategoryResponseSchema = Schema.Struct({
  data: AppCategorySchema,
  included: Schema.optionalKey(Schema.Array(Schema.Union([AppCategorySchema, AppCategorySchema]))),
  links: DocumentLinksSchema,
})

export type AppCategoryResponse = Schema.Schema.Type<typeof AppCategoryResponseSchema>

export const AppEncryptionDeclarationStateSchema = Schema.Literals([
  'IN_REVIEW',
  'APPROVED',
  'REJECTED',
  'INVALID',
  'EXPIRED',
])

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
})

export type AppEncryptionDeclaration = Schema.Schema.Type<typeof AppEncryptionDeclarationSchema>

export const AppEncryptionDeclarationBuildsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
})

export type AppEncryptionDeclarationBuildsLinkagesRequest = Schema.Schema.Type<
  typeof AppEncryptionDeclarationBuildsLinkagesRequestSchema
>

export const AppEncryptionDeclarationResponseSchema = Schema.Struct({
  data: AppEncryptionDeclarationSchema,
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: DocumentLinksSchema,
})

export type AppEncryptionDeclarationResponse = Schema.Schema.Type<
  typeof AppEncryptionDeclarationResponseSchema
>

export const AppEncryptionDeclarationsResponseSchema = Schema.Struct({
  data: Schema.Array(AppEncryptionDeclarationSchema),
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type AppEncryptionDeclarationsResponse = Schema.Schema.Type<
  typeof AppEncryptionDeclarationsResponseSchema
>

export const AppStoreAgeRatingSchema = Schema.Literals([
  'FOUR_PLUS',
  'NINE_PLUS',
  'TWELVE_PLUS',
  'SEVENTEEN_PLUS',
])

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
])

export type AppStoreVersionState = Schema.Schema.Type<typeof AppStoreVersionStateSchema>

export const BrazilAgeRatingSchema = Schema.Literals([
  'L',
  'TEN',
  'TWELVE',
  'FOURTEEN',
  'SIXTEEN',
  'EIGHTEEN',
])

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
})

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
})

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
})

export type AppInfoLocalizationCreateRequest = Schema.Schema.Type<
  typeof AppInfoLocalizationCreateRequestSchema
>

export const AppInfoLocalizationResponseSchema = Schema.Struct({
  data: AppInfoLocalizationSchema,
  links: DocumentLinksSchema,
})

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
})

export type AppInfoLocalizationUpdateRequest = Schema.Schema.Type<
  typeof AppInfoLocalizationUpdateRequestSchema
>

export const AppInfoLocalizationsResponseSchema = Schema.Struct({
  data: Schema.Array(AppInfoLocalizationSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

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
})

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
})

export type AppInfosResponse = Schema.Schema.Type<typeof AppInfosResponseSchema>

export const AppMediaStateErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
})

export type AppMediaStateError = Schema.Schema.Type<typeof AppMediaStateErrorSchema>

export const AppMediaAssetStateSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(AppMediaStateErrorSchema)),
  state: Schema.optionalKey(
    Schema.Literals(['AWAITING_UPLOAD', 'UPLOAD_COMPLETE', 'COMPLETE', 'FAILED']),
  ),
  warnings: Schema.optionalKey(Schema.Array(AppMediaStateErrorSchema)),
})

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
})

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
})

export type AppPreOrderCreateRequest = Schema.Schema.Type<typeof AppPreOrderCreateRequestSchema>

export const AppPreOrderResponseSchema = Schema.Struct({
  data: AppPreOrderSchema,
  links: DocumentLinksSchema,
})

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
})

export type AppPreOrderUpdateRequest = Schema.Schema.Type<typeof AppPreOrderUpdateRequestSchema>

export const ImageAssetSchema = Schema.Struct({
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  templateUrl: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ImageAsset = Schema.Schema.Type<typeof ImageAssetSchema>

export const UploadOperationHeaderSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type UploadOperationHeader = Schema.Schema.Type<typeof UploadOperationHeaderSchema>

export const UploadOperationSchema = Schema.Struct({
  length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  method: Schema.optionalKey(Schema.String),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  requestHeaders: Schema.optionalKey(Schema.Array(UploadOperationHeaderSchema)),
  url: Schema.optionalKey(Schema.String),
})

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
})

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
})

export type AppPreviewCreateRequest = Schema.Schema.Type<typeof AppPreviewCreateRequestSchema>

export const AppPreviewResponseSchema = Schema.Struct({
  data: AppPreviewSchema,
  links: DocumentLinksSchema,
})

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
])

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
})

export type AppPreviewSet = Schema.Schema.Type<typeof AppPreviewSetSchema>

export const AppPreviewSetAppPreviewsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('appPreviews') })),
})

export type AppPreviewSetAppPreviewsLinkagesRequest = Schema.Schema.Type<
  typeof AppPreviewSetAppPreviewsLinkagesRequestSchema
>

export const AppPreviewSetAppPreviewsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('appPreviews') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

export type AppPreviewSetCreateRequest = Schema.Schema.Type<typeof AppPreviewSetCreateRequestSchema>

export const AppPreviewSetResponseSchema = Schema.Struct({
  data: AppPreviewSetSchema,
  included: Schema.optionalKey(Schema.Array(AppPreviewSchema)),
  links: DocumentLinksSchema,
})

export type AppPreviewSetResponse = Schema.Schema.Type<typeof AppPreviewSetResponseSchema>

export const AppPreviewSetsResponseSchema = Schema.Struct({
  data: Schema.Array(AppPreviewSetSchema),
  included: Schema.optionalKey(Schema.Array(AppPreviewSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

export type AppPreviewUpdateRequest = Schema.Schema.Type<typeof AppPreviewUpdateRequestSchema>

export const AppPreviewsResponseSchema = Schema.Struct({
  data: Schema.Array(AppPreviewSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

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
})

export type AppPricePoint = Schema.Schema.Type<typeof AppPricePointSchema>

export const TerritorySchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Struct({ currency: Schema.optionalKey(Schema.String) })),
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('territories'),
})

export type Territory = Schema.Schema.Type<typeof TerritorySchema>

export const AppPricePointResponseSchema = Schema.Struct({
  data: AppPricePointSchema,
  included: Schema.optionalKey(Schema.Array(TerritorySchema)),
  links: DocumentLinksSchema,
})

export type AppPricePointResponse = Schema.Schema.Type<typeof AppPricePointResponseSchema>

export const AppPricePointsResponseSchema = Schema.Struct({
  data: Schema.Array(AppPricePointSchema),
  included: Schema.optionalKey(Schema.Array(TerritorySchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type AppPricePointsResponse = Schema.Schema.Type<typeof AppPricePointsResponseSchema>

export const AppPriceResponseSchema = Schema.Struct({
  data: AppPriceSchema,
  links: DocumentLinksSchema,
})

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
})

export type AppPriceTier = Schema.Schema.Type<typeof AppPriceTierSchema>

export const AppPriceTierResponseSchema = Schema.Struct({
  data: AppPriceTierSchema,
  included: Schema.optionalKey(Schema.Array(AppPricePointSchema)),
  links: DocumentLinksSchema,
})

export type AppPriceTierResponse = Schema.Schema.Type<typeof AppPriceTierResponseSchema>

export const AppPriceTiersResponseSchema = Schema.Struct({
  data: Schema.Array(AppPriceTierSchema),
  included: Schema.optionalKey(Schema.Array(AppPricePointSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type AppPriceTiersResponse = Schema.Schema.Type<typeof AppPriceTiersResponseSchema>

export const AppPricesResponseSchema = Schema.Struct({
  data: Schema.Array(AppPriceSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type AppScreenshotCreateRequest = Schema.Schema.Type<typeof AppScreenshotCreateRequestSchema>

export const AppScreenshotResponseSchema = Schema.Struct({
  data: AppScreenshotSchema,
  links: DocumentLinksSchema,
})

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
])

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
})

export type AppScreenshotSet = Schema.Schema.Type<typeof AppScreenshotSetSchema>

export const AppScreenshotSetAppScreenshotsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('appScreenshots') })),
})

export type AppScreenshotSetAppScreenshotsLinkagesRequest = Schema.Schema.Type<
  typeof AppScreenshotSetAppScreenshotsLinkagesRequestSchema
>

export const AppScreenshotSetAppScreenshotsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('appScreenshots') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

export type AppScreenshotSetCreateRequest = Schema.Schema.Type<
  typeof AppScreenshotSetCreateRequestSchema
>

export const AppScreenshotSetResponseSchema = Schema.Struct({
  data: AppScreenshotSetSchema,
  included: Schema.optionalKey(Schema.Array(AppScreenshotSchema)),
  links: DocumentLinksSchema,
})

export type AppScreenshotSetResponse = Schema.Schema.Type<typeof AppScreenshotSetResponseSchema>

export const AppScreenshotSetsResponseSchema = Schema.Struct({
  data: Schema.Array(AppScreenshotSetSchema),
  included: Schema.optionalKey(Schema.Array(AppScreenshotSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

export type AppScreenshotUpdateRequest = Schema.Schema.Type<typeof AppScreenshotUpdateRequestSchema>

export const AppScreenshotsResponseSchema = Schema.Struct({
  data: Schema.Array(AppScreenshotSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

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
})

export type AppStoreReviewAttachmentCreateRequest = Schema.Schema.Type<
  typeof AppStoreReviewAttachmentCreateRequestSchema
>

export const AppStoreReviewAttachmentResponseSchema = Schema.Struct({
  data: AppStoreReviewAttachmentSchema,
  links: DocumentLinksSchema,
})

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
})

export type AppStoreReviewAttachmentUpdateRequest = Schema.Schema.Type<
  typeof AppStoreReviewAttachmentUpdateRequestSchema
>

export const AppStoreReviewAttachmentsResponseSchema = Schema.Struct({
  data: Schema.Array(AppStoreReviewAttachmentSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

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
})

export type AppStoreReviewDetailCreateRequest = Schema.Schema.Type<
  typeof AppStoreReviewDetailCreateRequestSchema
>

export const AppStoreReviewDetailResponseSchema = Schema.Struct({
  data: AppStoreReviewDetailSchema,
  included: Schema.optionalKey(Schema.Array(AppStoreReviewAttachmentSchema)),
  links: DocumentLinksSchema,
})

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
})

export type AppStoreReviewDetailUpdateRequest = Schema.Schema.Type<
  typeof AppStoreReviewDetailUpdateRequestSchema
>

export const AppStoreVersionBuildLinkageRequestSchema = Schema.Struct({
  data: Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
})

export type AppStoreVersionBuildLinkageRequest = Schema.Schema.Type<
  typeof AppStoreVersionBuildLinkageRequestSchema
>

export const AppStoreVersionBuildLinkageResponseSchema = Schema.Struct({
  data: Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') }),
  links: DocumentLinksSchema,
})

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
})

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
})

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
})

export type AppStoreVersionLocalizationCreateRequest = Schema.Schema.Type<
  typeof AppStoreVersionLocalizationCreateRequestSchema
>

export const AppStoreVersionLocalizationResponseSchema = Schema.Struct({
  data: AppStoreVersionLocalizationSchema,
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([AppScreenshotSetSchema, AppPreviewSetSchema])),
  ),
  links: DocumentLinksSchema,
})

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
})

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
})

export type AppStoreVersionLocalizationsResponse = Schema.Schema.Type<
  typeof AppStoreVersionLocalizationsResponseSchema
>

export const PhasedReleaseStateSchema = Schema.Literals([
  'INACTIVE',
  'ACTIVE',
  'PAUSED',
  'COMPLETE',
])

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
})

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
})

export type AppStoreVersionPhasedReleaseCreateRequest = Schema.Schema.Type<
  typeof AppStoreVersionPhasedReleaseCreateRequestSchema
>

export const AppStoreVersionPhasedReleaseResponseSchema = Schema.Struct({
  data: AppStoreVersionPhasedReleaseSchema,
  links: DocumentLinksSchema,
})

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
})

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
})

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
})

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
})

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
})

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
})

export type AppStoreVersionSubmissionCreateRequest = Schema.Schema.Type<
  typeof AppStoreVersionSubmissionCreateRequestSchema
>

export const AppStoreVersionSubmissionResponseSchema = Schema.Struct({
  data: AppStoreVersionSubmissionSchema,
  links: DocumentLinksSchema,
})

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
})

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
})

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
})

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
})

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
})

export type BetaAppLocalizationCreateRequest = Schema.Schema.Type<
  typeof BetaAppLocalizationCreateRequestSchema
>

export const BetaAppLocalizationResponseSchema = Schema.Struct({
  data: BetaAppLocalizationSchema,
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: DocumentLinksSchema,
})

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
})

export type BetaAppLocalizationUpdateRequest = Schema.Schema.Type<
  typeof BetaAppLocalizationUpdateRequestSchema
>

export const BetaAppLocalizationsResponseSchema = Schema.Struct({
  data: Schema.Array(BetaAppLocalizationSchema),
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type BetaAppLocalizationsResponse = Schema.Schema.Type<
  typeof BetaAppLocalizationsResponseSchema
>

export const BetaAppReviewDetailResponseSchema = Schema.Struct({
  data: BetaAppReviewDetailSchema,
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: DocumentLinksSchema,
})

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
})

export type BetaAppReviewDetailUpdateRequest = Schema.Schema.Type<
  typeof BetaAppReviewDetailUpdateRequestSchema
>

export const BetaAppReviewDetailsResponseSchema = Schema.Struct({
  data: Schema.Array(BetaAppReviewDetailSchema),
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type BetaAppReviewDetailsResponse = Schema.Schema.Type<
  typeof BetaAppReviewDetailsResponseSchema
>

export const BetaReviewStateSchema = Schema.Literals([
  'WAITING_FOR_REVIEW',
  'IN_REVIEW',
  'REJECTED',
  'APPROVED',
])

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
})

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
})

export type BetaAppReviewSubmissionCreateRequest = Schema.Schema.Type<
  typeof BetaAppReviewSubmissionCreateRequestSchema
>

export const BetaAppReviewSubmissionResponseSchema = Schema.Struct({
  data: BetaAppReviewSubmissionSchema,
  included: Schema.optionalKey(Schema.Array(BuildSchema)),
  links: DocumentLinksSchema,
})

export type BetaAppReviewSubmissionResponse = Schema.Schema.Type<
  typeof BetaAppReviewSubmissionResponseSchema
>

export const BetaAppReviewSubmissionsResponseSchema = Schema.Struct({
  data: Schema.Array(BetaAppReviewSubmissionSchema),
  included: Schema.optionalKey(Schema.Array(BuildSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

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
})

export type BetaBuildLocalizationCreateRequest = Schema.Schema.Type<
  typeof BetaBuildLocalizationCreateRequestSchema
>

export const BetaBuildLocalizationResponseSchema = Schema.Struct({
  data: BetaBuildLocalizationSchema,
  included: Schema.optionalKey(Schema.Array(BuildSchema)),
  links: DocumentLinksSchema,
})

export type BetaBuildLocalizationResponse = Schema.Schema.Type<
  typeof BetaBuildLocalizationResponseSchema
>

export const BetaBuildLocalizationUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(Schema.Struct({ whatsNew: Schema.optionalKey(Schema.String) })),
    id: Schema.String,
    type: Schema.Literal('betaBuildLocalizations'),
  }),
})

export type BetaBuildLocalizationUpdateRequest = Schema.Schema.Type<
  typeof BetaBuildLocalizationUpdateRequestSchema
>

export const BetaBuildLocalizationsResponseSchema = Schema.Struct({
  data: Schema.Array(BetaBuildLocalizationSchema),
  included: Schema.optionalKey(Schema.Array(BuildSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type BetaBuildLocalizationsResponse = Schema.Schema.Type<
  typeof BetaBuildLocalizationsResponseSchema
>

export const BetaGroupBetaTestersLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') })),
})

export type BetaGroupBetaTestersLinkagesRequest = Schema.Schema.Type<
  typeof BetaGroupBetaTestersLinkagesRequestSchema
>

export const BetaGroupBetaTestersLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type BetaGroupBetaTestersLinkagesResponse = Schema.Schema.Type<
  typeof BetaGroupBetaTestersLinkagesResponseSchema
>

export const BetaGroupBuildsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
})

export type BetaGroupBuildsLinkagesRequest = Schema.Schema.Type<
  typeof BetaGroupBuildsLinkagesRequestSchema
>

export const BetaGroupBuildsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

export type BetaGroupCreateRequest = Schema.Schema.Type<typeof BetaGroupCreateRequestSchema>

export const BetaInviteTypeSchema = Schema.Literals(['EMAIL', 'PUBLIC_LINK'])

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
})

export type BetaTester = Schema.Schema.Type<typeof BetaTesterSchema>

export const BetaGroupResponseSchema = Schema.Struct({
  data: BetaGroupSchema,
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([AppSchema, BuildSchema, BetaTesterSchema])),
  ),
  links: DocumentLinksSchema,
})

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
})

export type BetaGroupUpdateRequest = Schema.Schema.Type<typeof BetaGroupUpdateRequestSchema>

export const BetaGroupsResponseSchema = Schema.Struct({
  data: Schema.Array(BetaGroupSchema),
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([AppSchema, BuildSchema, BetaTesterSchema])),
  ),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type BetaGroupsResponse = Schema.Schema.Type<typeof BetaGroupsResponseSchema>

export const BetaLicenseAgreementResponseSchema = Schema.Struct({
  data: BetaLicenseAgreementSchema,
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: DocumentLinksSchema,
})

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
})

export type BetaLicenseAgreementUpdateRequest = Schema.Schema.Type<
  typeof BetaLicenseAgreementUpdateRequestSchema
>

export const BetaLicenseAgreementsResponseSchema = Schema.Struct({
  data: Schema.Array(BetaLicenseAgreementSchema),
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type BetaLicenseAgreementsResponse = Schema.Schema.Type<
  typeof BetaLicenseAgreementsResponseSchema
>

export const BetaTesterAppsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
})

export type BetaTesterAppsLinkagesRequest = Schema.Schema.Type<
  typeof BetaTesterAppsLinkagesRequestSchema
>

export const BetaTesterAppsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type BetaTesterAppsLinkagesResponse = Schema.Schema.Type<
  typeof BetaTesterAppsLinkagesResponseSchema
>

export const BetaTesterBetaGroupsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaGroups') })),
})

export type BetaTesterBetaGroupsLinkagesRequest = Schema.Schema.Type<
  typeof BetaTesterBetaGroupsLinkagesRequestSchema
>

export const BetaTesterBetaGroupsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaGroups') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type BetaTesterBetaGroupsLinkagesResponse = Schema.Schema.Type<
  typeof BetaTesterBetaGroupsLinkagesResponseSchema
>

export const BetaTesterBuildsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
})

export type BetaTesterBuildsLinkagesRequest = Schema.Schema.Type<
  typeof BetaTesterBuildsLinkagesRequestSchema
>

export const BetaTesterBuildsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('builds') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

export type BetaTesterCreateRequest = Schema.Schema.Type<typeof BetaTesterCreateRequestSchema>

export const BetaTesterInvitationSchema = Schema.Struct({
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('betaTesterInvitations'),
})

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
})

export type BetaTesterInvitationCreateRequest = Schema.Schema.Type<
  typeof BetaTesterInvitationCreateRequestSchema
>

export const BetaTesterInvitationResponseSchema = Schema.Struct({
  data: BetaTesterInvitationSchema,
  links: DocumentLinksSchema,
})

export type BetaTesterInvitationResponse = Schema.Schema.Type<
  typeof BetaTesterInvitationResponseSchema
>

export const BetaTesterResponseSchema = Schema.Struct({
  data: BetaTesterSchema,
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([AppSchema, BetaGroupSchema, BuildSchema])),
  ),
  links: DocumentLinksSchema,
})

export type BetaTesterResponse = Schema.Schema.Type<typeof BetaTesterResponseSchema>

export const BetaTestersResponseSchema = Schema.Struct({
  data: Schema.Array(BetaTesterSchema),
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([AppSchema, BetaGroupSchema, BuildSchema])),
  ),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type BetaTestersResponse = Schema.Schema.Type<typeof BetaTestersResponseSchema>

export const BuildAppEncryptionDeclarationLinkageRequestSchema = Schema.Struct({
  data: Schema.Struct({ id: Schema.String, type: Schema.Literal('appEncryptionDeclarations') }),
})

export type BuildAppEncryptionDeclarationLinkageRequest = Schema.Schema.Type<
  typeof BuildAppEncryptionDeclarationLinkageRequestSchema
>

export const BuildAppEncryptionDeclarationLinkageResponseSchema = Schema.Struct({
  data: Schema.Struct({ id: Schema.String, type: Schema.Literal('appEncryptionDeclarations') }),
  links: DocumentLinksSchema,
})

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
])

export type ExternalBetaState = Schema.Schema.Type<typeof ExternalBetaStateSchema>

export const InternalBetaStateSchema = Schema.Literals([
  'PROCESSING',
  'PROCESSING_EXCEPTION',
  'MISSING_EXPORT_COMPLIANCE',
  'READY_FOR_BETA_TESTING',
  'IN_BETA_TESTING',
  'EXPIRED',
  'IN_EXPORT_COMPLIANCE_REVIEW',
])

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
})

export type BuildBetaDetail = Schema.Schema.Type<typeof BuildBetaDetailSchema>

export const BuildBetaDetailResponseSchema = Schema.Struct({
  data: BuildBetaDetailSchema,
  included: Schema.optionalKey(Schema.Array(BuildSchema)),
  links: DocumentLinksSchema,
})

export type BuildBetaDetailResponse = Schema.Schema.Type<typeof BuildBetaDetailResponseSchema>

export const BuildBetaDetailUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(
      Schema.Struct({ autoNotifyEnabled: Schema.optionalKey(Schema.Boolean) }),
    ),
    id: Schema.String,
    type: Schema.Literal('buildBetaDetails'),
  }),
})

export type BuildBetaDetailUpdateRequest = Schema.Schema.Type<
  typeof BuildBetaDetailUpdateRequestSchema
>

export const BuildBetaDetailsResponseSchema = Schema.Struct({
  data: Schema.Array(BuildBetaDetailSchema),
  included: Schema.optionalKey(Schema.Array(BuildSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type BuildBetaDetailsResponse = Schema.Schema.Type<typeof BuildBetaDetailsResponseSchema>

export const BuildBetaGroupsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaGroups') })),
})

export type BuildBetaGroupsLinkagesRequest = Schema.Schema.Type<
  typeof BuildBetaGroupsLinkagesRequestSchema
>

export const BuildBetaNotificationSchema = Schema.Struct({
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('buildBetaNotifications'),
})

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
})

export type BuildBetaNotificationCreateRequest = Schema.Schema.Type<
  typeof BuildBetaNotificationCreateRequestSchema
>

export const BuildBetaNotificationResponseSchema = Schema.Struct({
  data: BuildBetaNotificationSchema,
  links: DocumentLinksSchema,
})

export type BuildBetaNotificationResponse = Schema.Schema.Type<
  typeof BuildBetaNotificationResponseSchema
>

export const IconAssetTypeSchema = Schema.Literals([
  'APP_STORE',
  'MESSAGES_APP_STORE',
  'WATCH_APP_STORE',
  'TV_OS_HOME_SCREEN',
  'TV_OS_TOP_SHELF',
])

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
})

export type BuildIcon = Schema.Schema.Type<typeof BuildIconSchema>

export const BuildIconsResponseSchema = Schema.Struct({
  data: Schema.Array(BuildIconSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type BuildIconsResponse = Schema.Schema.Type<typeof BuildIconsResponseSchema>

export const BuildIndividualTestersLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') })),
})

export type BuildIndividualTestersLinkagesRequest = Schema.Schema.Type<
  typeof BuildIndividualTestersLinkagesRequestSchema
>

export const BuildIndividualTestersLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('betaTesters') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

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
})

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
})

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
})

export type BuildsResponse = Schema.Schema.Type<typeof BuildsResponseSchema>

export const BundleIdPlatformSchema = Schema.Literals(['IOS', 'MAC_OS'])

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
})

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
])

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
})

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
})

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
})

export type BundleIdCapability = Schema.Schema.Type<typeof BundleIdCapabilitySchema>

export const BundleIdCapabilitiesResponseSchema = Schema.Struct({
  data: Schema.Array(BundleIdCapabilitySchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

export type BundleIdCapabilityCreateRequest = Schema.Schema.Type<
  typeof BundleIdCapabilityCreateRequestSchema
>

export const BundleIdCapabilityResponseSchema = Schema.Struct({
  data: BundleIdCapabilitySchema,
  links: DocumentLinksSchema,
})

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
})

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
})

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
})

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const BundleIdResponseSchema = Schema.Struct({
  data: BundleIdSchema,
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([ProfileSchema, BundleIdCapabilitySchema, AppSchema])),
  ),
  links: DocumentLinksSchema,
})

export type BundleIdResponse = Schema.Schema.Type<typeof BundleIdResponseSchema>

export const BundleIdUpdateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.optionalKey(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    id: Schema.String,
    type: Schema.Literal('bundleIds'),
  }),
})

export type BundleIdUpdateRequest = Schema.Schema.Type<typeof BundleIdUpdateRequestSchema>

export const BundleIdsResponseSchema = Schema.Struct({
  data: Schema.Array(BundleIdSchema),
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([ProfileSchema, BundleIdCapabilitySchema, AppSchema])),
  ),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
])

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
})

export type Certificate = Schema.Schema.Type<typeof CertificateSchema>

export const CertificateCreateRequestSchema = Schema.Struct({
  data: Schema.Struct({
    attributes: Schema.Struct({
      certificateType: CertificateTypeSchema,
      csrContent: Schema.String,
    }),
    type: Schema.Literal('certificates'),
  }),
})

export type CertificateCreateRequest = Schema.Schema.Type<typeof CertificateCreateRequestSchema>

export const CertificateResponseSchema = Schema.Struct({
  data: CertificateSchema,
  links: DocumentLinksSchema,
})

export type CertificateResponse = Schema.Schema.Type<typeof CertificateResponseSchema>

export const CertificatesResponseSchema = Schema.Struct({
  data: Schema.Array(CertificateSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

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
})

export type DeviceCreateRequest = Schema.Schema.Type<typeof DeviceCreateRequestSchema>

export const DeviceResponseSchema = Schema.Struct({
  data: DeviceSchema,
  links: DocumentLinksSchema,
})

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
})

export type DeviceUpdateRequest = Schema.Schema.Type<typeof DeviceUpdateRequestSchema>

export const DevicesResponseSchema = Schema.Struct({
  data: Schema.Array(DeviceSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type DevicesResponse = Schema.Schema.Type<typeof DevicesResponseSchema>

export const DiagnosticLogSchema = Schema.Struct({
  id: Schema.String,
  links: ResourceLinksSchema,
  type: Schema.Literal('diagnosticLogs'),
})

export type DiagnosticLog = Schema.Schema.Type<typeof DiagnosticLogSchema>

export const DiagnosticLogsResponseSchema = Schema.Struct({
  data: Schema.Array(DiagnosticLogSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type DiagnosticLogsResponse = Schema.Schema.Type<typeof DiagnosticLogsResponseSchema>

export const DiagnosticSignaturesResponseSchema = Schema.Struct({
  data: Schema.Array(DiagnosticSignatureSchema),
  included: Schema.optionalKey(Schema.Array(DiagnosticLogSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

export type EndUserLicenseAgreementCreateRequest = Schema.Schema.Type<
  typeof EndUserLicenseAgreementCreateRequestSchema
>

export const EndUserLicenseAgreementResponseSchema = Schema.Struct({
  data: EndUserLicenseAgreementSchema,
  included: Schema.optionalKey(Schema.Array(TerritorySchema)),
  links: DocumentLinksSchema,
})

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
})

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
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({ id: Schema.String, type: Schema.Literal('gameCenterEnabledVersions') }),
  ),
})

export type GameCenterEnabledVersionCompatibleVersionsLinkagesRequest = Schema.Schema.Type<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema
>

export const GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({ id: Schema.String, type: Schema.Literal('gameCenterEnabledVersions') }),
  ),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type GameCenterEnabledVersionCompatibleVersionsLinkagesResponse = Schema.Schema.Type<
  typeof GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema
>

export const GameCenterEnabledVersionsResponseSchema = Schema.Struct({
  data: Schema.Array(GameCenterEnabledVersionSchema),
  included: Schema.optionalKey(Schema.Array(GameCenterEnabledVersionSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

export type IdfaDeclarationCreateRequest = Schema.Schema.Type<
  typeof IdfaDeclarationCreateRequestSchema
>

export const IdfaDeclarationResponseSchema = Schema.Struct({
  data: IdfaDeclarationSchema,
  links: DocumentLinksSchema,
})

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
})

export type IdfaDeclarationUpdateRequest = Schema.Schema.Type<
  typeof IdfaDeclarationUpdateRequestSchema
>

export const InAppPurchaseResponseSchema = Schema.Struct({
  data: InAppPurchaseSchema,
  links: DocumentLinksSchema,
})

export type InAppPurchaseResponse = Schema.Schema.Type<typeof InAppPurchaseResponseSchema>

export const InAppPurchasesResponseSchema = Schema.Struct({
  data: Schema.Array(InAppPurchaseSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type InAppPurchasesResponse = Schema.Schema.Type<typeof InAppPurchasesResponseSchema>

export const PerfPowerMetricsResponseSchema = Schema.Struct({
  data: Schema.Array(PerfPowerMetricSchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type PerfPowerMetricsResponse = Schema.Schema.Type<typeof PerfPowerMetricsResponseSchema>

export const PreReleaseVersionsResponseSchema = Schema.Struct({
  data: Schema.Array(PrereleaseVersionSchema),
  included: Schema.optionalKey(Schema.Array(Schema.Union([BuildSchema, AppSchema]))),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type PreReleaseVersionsResponse = Schema.Schema.Type<typeof PreReleaseVersionsResponseSchema>

export const PrereleaseVersionResponseSchema = Schema.Struct({
  data: PrereleaseVersionSchema,
  included: Schema.optionalKey(Schema.Array(Schema.Union([BuildSchema, AppSchema]))),
  links: DocumentLinksSchema,
})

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
})

export type ProfileCreateRequest = Schema.Schema.Type<typeof ProfileCreateRequestSchema>

export const ProfileResponseSchema = Schema.Struct({
  data: ProfileSchema,
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([BundleIdSchema, DeviceSchema, CertificateSchema])),
  ),
  links: DocumentLinksSchema,
})

export type ProfileResponse = Schema.Schema.Type<typeof ProfileResponseSchema>

export const ProfilesResponseSchema = Schema.Struct({
  data: Schema.Array(ProfileSchema),
  included: Schema.optionalKey(
    Schema.Array(Schema.Union([BundleIdSchema, DeviceSchema, CertificateSchema])),
  ),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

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
})

export type RoutingAppCoverageCreateRequest = Schema.Schema.Type<
  typeof RoutingAppCoverageCreateRequestSchema
>

export const RoutingAppCoverageResponseSchema = Schema.Struct({
  data: RoutingAppCoverageSchema,
  links: DocumentLinksSchema,
})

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
})

export type RoutingAppCoverageUpdateRequest = Schema.Schema.Type<
  typeof RoutingAppCoverageUpdateRequestSchema
>

export const TerritoriesResponseSchema = Schema.Struct({
  data: Schema.Array(TerritorySchema),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type TerritoriesResponse = Schema.Schema.Type<typeof TerritoriesResponseSchema>

export const TerritoryResponseSchema = Schema.Struct({
  data: TerritorySchema,
  links: DocumentLinksSchema,
})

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
])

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
})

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
})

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
})

export type UserInvitationCreateRequest = Schema.Schema.Type<
  typeof UserInvitationCreateRequestSchema
>

export const UserInvitationResponseSchema = Schema.Struct({
  data: UserInvitationSchema,
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: DocumentLinksSchema,
})

export type UserInvitationResponse = Schema.Schema.Type<typeof UserInvitationResponseSchema>

export const UserInvitationsResponseSchema = Schema.Struct({
  data: Schema.Array(UserInvitationSchema),
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type UserInvitationsResponse = Schema.Schema.Type<typeof UserInvitationsResponseSchema>

export const UserResponseSchema = Schema.Struct({
  data: UserSchema,
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: DocumentLinksSchema,
})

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
})

export type UserUpdateRequest = Schema.Schema.Type<typeof UserUpdateRequestSchema>

export const UserVisibleAppsLinkagesRequestSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
})

export type UserVisibleAppsLinkagesRequest = Schema.Schema.Type<
  typeof UserVisibleAppsLinkagesRequestSchema
>

export const UserVisibleAppsLinkagesResponseSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({ id: Schema.String, type: Schema.Literal('apps') })),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type UserVisibleAppsLinkagesResponse = Schema.Schema.Type<
  typeof UserVisibleAppsLinkagesResponseSchema
>

export const UsersResponseSchema = Schema.Struct({
  data: Schema.Array(UserSchema),
  included: Schema.optionalKey(Schema.Array(AppSchema)),
  links: PagedDocumentLinksSchema,
  meta: Schema.optionalKey(PagingInformationSchema),
})

export type UsersResponse = Schema.Schema.Type<typeof UsersResponseSchema>

export const ItcBearerTokenSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const patchV1AgeRatingDeclarationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AgeRatingDeclarationUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AgeRatingDeclarationResponseSchema),
})

export const getV1AppCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[platforms]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
        ),
      ),
      'exists[parent]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'fields[appCategories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories']))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'subcategories']))),
        ),
      ),
      'limit[subcategories]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppCategoriesResponseSchema),
})

export const getV1AppCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appCategories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories']))),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'subcategories']))),
        ),
      ),
      'limit[subcategories]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppCategoryResponseSchema),
})

export const getV1AppCategoriesIdParentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appCategories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppCategoryResponseSchema),
})

export const getV1AppCategoriesIdSubcategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appCategories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories']))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppCategoriesResponseSchema),
})

export const getV1AppEncryptionDeclarationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[platform]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
        ),
      ),
      'filter[app]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'fields[appEncryptionDeclarations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppEncryptionDeclarationsResponseSchema),
})

export const getV1AppEncryptionDeclarationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appEncryptionDeclarations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppEncryptionDeclarationResponseSchema),
})

export const getV1AppEncryptionDeclarationsIdAppHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppResponseSchema),
})

export const postV1AppEncryptionDeclarationsIdRelationshipsBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppEncryptionDeclarationBuildsLinkagesRequestSchema),
})

export const postV1AppInfoLocalizationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppInfoLocalizationCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AppInfoLocalizationResponseSchema),
})

export const getV1AppInfoLocalizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appInfoLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('appInfo'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppInfoLocalizationResponseSchema),
})

export const deleteV1AppInfoLocalizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1AppInfoLocalizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppInfoLocalizationUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AppInfoLocalizationResponseSchema),
})

export const getV1AppInfosIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appInfos]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[ageRatingDeclarations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appCategories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories']))),
        ),
      ),
      'fields[appInfoLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
        ),
      ),
      'limit[appInfoLocalizations]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppInfoResponseSchema),
})

export const patchV1AppInfosIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppInfoUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AppInfoResponseSchema),
})

export const getV1AppInfosIdAgeRatingDeclarationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[ageRatingDeclarations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AgeRatingDeclarationResponseSchema),
})

export const getV1AppInfosIdAppInfoLocalizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[locale]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'fields[appInfos]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appInfoLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('appInfo'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppInfoLocalizationsResponseSchema),
})

export const getV1AppInfosIdPrimaryCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appCategories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppCategoryResponseSchema),
})

export const getV1AppInfosIdPrimarySubcategoryOneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appCategories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppCategoryResponseSchema),
})

export const getV1AppInfosIdPrimarySubcategoryTwoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appCategories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppCategoryResponseSchema),
})

export const getV1AppInfosIdSecondaryCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appCategories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppCategoryResponseSchema),
})

export const getV1AppInfosIdSecondarySubcategoryOneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appCategories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppCategoryResponseSchema),
})

export const getV1AppInfosIdSecondarySubcategoryTwoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appCategories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppCategoryResponseSchema),
})

export const postV1AppPreOrdersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppPreOrderCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AppPreOrderResponseSchema),
})

export const getV1AppPreOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appPreOrders]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPreOrderResponseSchema),
})

export const deleteV1AppPreOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1AppPreOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppPreOrderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AppPreOrderResponseSchema),
})

export const postV1AppPreviewSetsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppPreviewSetCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AppPreviewSetResponseSchema),
})

export const getV1AppPreviewSetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appPreviewSets]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['appPreviews', 'appStoreVersionLocalization', 'previewType']),
            ),
          ),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['appPreviews', 'appStoreVersionLocalization'])),
          ),
        ),
      ),
      'fields[appPreviews]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'limit[appPreviews]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPreviewSetResponseSchema),
})

export const deleteV1AppPreviewSetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV1AppPreviewSetsIdAppPreviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appPreviews]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appPreviewSets]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['appPreviews', 'appStoreVersionLocalization', 'previewType']),
            ),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('appPreviewSet'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPreviewsResponseSchema),
})

export const getV1AppPreviewSetsIdRelationshipsAppPreviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPreviewSetAppPreviewsLinkagesResponseSchema),
})

export const patchV1AppPreviewSetsIdRelationshipsAppPreviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppPreviewSetAppPreviewsLinkagesRequestSchema),
})

export const postV1AppPreviewsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppPreviewCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AppPreviewResponseSchema),
})

export const getV1AppPreviewsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appPreviews]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('appPreviewSet'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPreviewResponseSchema),
})

export const deleteV1AppPreviewsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1AppPreviewsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppPreviewUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AppPreviewResponseSchema),
})

export const getV1AppPricePointsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[priceTier]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[territory]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'fields[appPricePoints]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['priceTier', 'territory']))),
        ),
      ),
      'fields[territories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPricePointsResponseSchema),
})

export const getV1AppPricePointsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appPricePoints]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['priceTier', 'territory']))),
        ),
      ),
      'fields[territories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPricePointResponseSchema),
})

export const getV1AppPricePointsIdTerritoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[territories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TerritoryResponseSchema),
})

export const getV1AppPriceTiersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[id]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'fields[appPriceTiers]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('pricePoints'))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('pricePoints'))),
        ),
      ),
      'fields[appPricePoints]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
        ),
      ),
      'limit[pricePoints]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPriceTiersResponseSchema),
})

export const getV1AppPriceTiersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appPriceTiers]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('pricePoints'))),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('pricePoints'))),
        ),
      ),
      'fields[appPricePoints]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
        ),
      ),
      'limit[pricePoints]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPriceTierResponseSchema),
})

export const getV1AppPriceTiersIdPricePointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appPricePoints]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['customerPrice', 'priceTier', 'proceeds', 'territory'])),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPricePointsResponseSchema),
})

export const getV1AppPricesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appPrices]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'priceTier']))),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'priceTier']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPriceResponseSchema),
})

export const postV1AppScreenshotSetsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppScreenshotSetCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AppScreenshotSetResponseSchema),
})

export const getV1AppScreenshotSetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appScreenshotSets]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['appScreenshots', 'appStoreVersionLocalization'])),
          ),
        ),
      ),
      'fields[appScreenshots]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'limit[appScreenshots]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppScreenshotSetResponseSchema),
})

export const deleteV1AppScreenshotSetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV1AppScreenshotSetsIdAppScreenshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appScreenshotSets]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
        ),
      ),
      'fields[appScreenshots]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('appScreenshotSet'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppScreenshotsResponseSchema),
})

export const getV1AppScreenshotSetsIdRelationshipsAppScreenshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppScreenshotSetAppScreenshotsLinkagesResponseSchema),
})

export const patchV1AppScreenshotSetsIdRelationshipsAppScreenshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppScreenshotSetAppScreenshotsLinkagesRequestSchema),
})

export const postV1AppScreenshotsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppScreenshotCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AppScreenshotResponseSchema),
})

export const getV1AppScreenshotsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appScreenshots]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('appScreenshotSet'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppScreenshotResponseSchema),
})

export const deleteV1AppScreenshotsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1AppScreenshotsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppScreenshotUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AppScreenshotResponseSchema),
})

export const postV1AppStoreReviewAttachmentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppStoreReviewAttachmentCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AppStoreReviewAttachmentResponseSchema),
})

export const getV1AppStoreReviewAttachmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appStoreReviewAttachments]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('appStoreReviewDetail'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppStoreReviewAttachmentResponseSchema),
})

export const deleteV1AppStoreReviewAttachmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1AppStoreReviewAttachmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppStoreReviewAttachmentUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AppStoreReviewAttachmentResponseSchema),
})

export const postV1AppStoreReviewDetailsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppStoreReviewDetailCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AppStoreReviewDetailResponseSchema),
})

export const getV1AppStoreReviewDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appStoreReviewDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['appStoreReviewAttachments', 'appStoreVersion'])),
          ),
        ),
      ),
      'fields[appStoreReviewAttachments]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'limit[appStoreReviewAttachments]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppStoreReviewDetailResponseSchema),
})

export const patchV1AppStoreReviewDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppStoreReviewDetailUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AppStoreReviewDetailResponseSchema),
})

export const getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appStoreReviewDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appStoreReviewAttachments]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('appStoreReviewDetail'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppStoreReviewAttachmentsResponseSchema),
})

export const postV1AppStoreVersionLocalizationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppStoreVersionLocalizationCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AppStoreVersionLocalizationResponseSchema),
})

export const getV1AppStoreVersionLocalizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appStoreVersionLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['appPreviewSets', 'appScreenshotSets', 'appStoreVersion']),
            ),
          ),
        ),
      ),
      'fields[appScreenshotSets]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
        ),
      ),
      'fields[appPreviewSets]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['appPreviews', 'appStoreVersionLocalization', 'previewType']),
            ),
          ),
        ),
      ),
      'limit[appPreviewSets]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[appScreenshotSets]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppStoreVersionLocalizationResponseSchema),
})

export const deleteV1AppStoreVersionLocalizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1AppStoreVersionLocalizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppStoreVersionLocalizationUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AppStoreVersionLocalizationResponseSchema),
})

export const getV1AppStoreVersionLocalizationsIdAppPreviewSetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[previewType]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appStoreVersionLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appPreviews]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appPreviewSets]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['appPreviews', 'appStoreVersionLocalization', 'previewType']),
            ),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['appPreviews', 'appStoreVersionLocalization'])),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPreviewSetsResponseSchema),
})

export const getV1AppStoreVersionLocalizationsIdAppScreenshotSetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[screenshotDisplayType]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appStoreVersionLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appScreenshotSets]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'appScreenshots',
                'appStoreVersionLocalization',
                'screenshotDisplayType',
              ]),
            ),
          ),
        ),
      ),
      'fields[appScreenshots]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['appScreenshots', 'appStoreVersionLocalization'])),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppScreenshotSetsResponseSchema),
})

export const postV1AppStoreVersionPhasedReleasesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppStoreVersionPhasedReleaseCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AppStoreVersionPhasedReleaseResponseSchema),
})

export const deleteV1AppStoreVersionPhasedReleasesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1AppStoreVersionPhasedReleasesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppStoreVersionPhasedReleaseUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AppStoreVersionPhasedReleaseResponseSchema),
})

export const postV1AppStoreVersionSubmissionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppStoreVersionSubmissionCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AppStoreVersionSubmissionResponseSchema),
})

export const deleteV1AppStoreVersionSubmissionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postV1AppStoreVersionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AppStoreVersionCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AppStoreVersionResponseSchema),
})

export const getV1AppStoreVersionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appStoreVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appStoreVersionLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[idfaDeclarations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'appStoreVersion',
                'attributesActionWithPreviousAd',
                'attributesAppInstallationToPreviousAd',
                'honorsLimitedAdTracking',
                'servesAds',
              ]),
            ),
          ),
        ),
      ),
      'fields[routingAppCoverages]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appStoreVersionPhasedReleases]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'appStoreVersion',
                'currentDayNumber',
                'phasedReleaseState',
                'startDate',
                'totalPauseDuration',
              ]),
            ),
          ),
        ),
      ),
      'fields[ageRatingDeclarations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appStoreReviewDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'fields[appStoreVersionSubmissions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('appStoreVersion'))),
        ),
      ),
      'limit[appStoreVersionLocalizations]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppStoreVersionResponseSchema),
})

export const deleteV1AppStoreVersionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1AppStoreVersionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppStoreVersionUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AppStoreVersionResponseSchema),
})

export const getV1AppStoreVersionsIdAgeRatingDeclarationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[ageRatingDeclarations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AgeRatingDeclarationResponseSchema),
})

export const getV1AppStoreVersionsIdAppStoreReviewDetailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appStoreReviewDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appStoreVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appStoreReviewAttachments]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['appStoreReviewAttachments', 'appStoreVersion'])),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppStoreReviewDetailResponseSchema),
})

export const getV1AppStoreVersionsIdAppStoreVersionLocalizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appStoreVersionLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppStoreVersionLocalizationsResponseSchema),
})

export const getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appStoreVersionPhasedReleases]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'appStoreVersion',
                'currentDayNumber',
                'phasedReleaseState',
                'startDate',
                'totalPauseDuration',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppStoreVersionPhasedReleaseResponseSchema),
})

export const getV1AppStoreVersionsIdAppStoreVersionSubmissionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appStoreVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appStoreVersionSubmissions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('appStoreVersion'))),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('appStoreVersion'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppStoreVersionSubmissionResponseSchema),
})

export const getV1AppStoreVersionsIdBuildHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildResponseSchema),
})

export const getV1AppStoreVersionsIdIdfaDeclarationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[idfaDeclarations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'appStoreVersion',
                'attributesActionWithPreviousAd',
                'attributesAppInstallationToPreviousAd',
                'honorsLimitedAdTracking',
                'servesAds',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IdfaDeclarationResponseSchema),
})

export const getV1AppStoreVersionsIdRelationshipsBuildHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AppStoreVersionBuildLinkageResponseSchema),
})

export const patchV1AppStoreVersionsIdRelationshipsBuildHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppStoreVersionBuildLinkageRequestSchema),
})

export const getV1AppStoreVersionsIdRoutingAppCoverageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[routingAppCoverages]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RoutingAppCoverageResponseSchema),
})

export const getV1AppsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[appStoreVersions.appStoreState]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'filter[appStoreVersions.platform]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
        ),
      ),
      'filter[bundleId]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[name]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[sku]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[appStoreVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[id]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'exists[gameCenterEnabledVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['bundleId', '-bundleId', 'name', '-name', 'sku', '-sku']),
            ),
          ),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[betaGroups]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[perfPowerMetrics]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['deviceType', 'metricType', 'platform']))),
        ),
      ),
      'fields[appInfos]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appPreOrders]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
        ),
      ),
      'fields[preReleaseVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version']))),
        ),
      ),
      'fields[appPrices]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'priceTier']))),
        ),
      ),
      'fields[inAppPurchases]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
        ),
      ),
      'fields[betaAppReviewDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'fields[territories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
        ),
      ),
      'fields[gameCenterEnabledVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'app',
                'compatibleVersions',
                'iconAsset',
                'platform',
                'versionString',
              ]),
            ),
          ),
        ),
      ),
      'fields[appStoreVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'fields[betaAppLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[betaLicenseAgreements]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['agreementText', 'app']))),
        ),
      ),
      'fields[endUserLicenseAgreements]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['agreementText', 'app', 'territories']))),
        ),
      ),
      'limit[appInfos]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[appStoreVersions]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[availableTerritories]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[betaAppLocalizations]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[betaGroups]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[builds]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[gameCenterEnabledVersions]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[inAppPurchases]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[preReleaseVersions]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[prices]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppsResponseSchema),
})

export const getV1AppsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[betaGroups]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[perfPowerMetrics]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['deviceType', 'metricType', 'platform']))),
        ),
      ),
      'fields[appInfos]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appPreOrders]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
        ),
      ),
      'fields[preReleaseVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version']))),
        ),
      ),
      'fields[appPrices]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'priceTier']))),
        ),
      ),
      'fields[inAppPurchases]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
        ),
      ),
      'fields[betaAppReviewDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'fields[territories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
        ),
      ),
      'fields[gameCenterEnabledVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'app',
                'compatibleVersions',
                'iconAsset',
                'platform',
                'versionString',
              ]),
            ),
          ),
        ),
      ),
      'fields[appStoreVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'fields[betaAppLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[betaLicenseAgreements]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['agreementText', 'app']))),
        ),
      ),
      'fields[endUserLicenseAgreements]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['agreementText', 'app', 'territories']))),
        ),
      ),
      'limit[appInfos]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[appStoreVersions]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[availableTerritories]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[betaAppLocalizations]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[betaGroups]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[builds]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[gameCenterEnabledVersions]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[inAppPurchases]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[preReleaseVersions]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[prices]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppResponseSchema),
})

export const patchV1AppsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AppResponseSchema),
})

export const getV1AppsIdAppInfosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[ageRatingDeclarations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appInfos]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appCategories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['parent', 'platforms', 'subcategories']))),
        ),
      ),
      'fields[appInfoLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'appInfo',
                'locale',
                'name',
                'privacyPolicyText',
                'privacyPolicyUrl',
                'subtitle',
              ]),
            ),
          ),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppInfosResponseSchema),
})

export const getV1AppsIdAppStoreVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[appStoreState]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'filter[platform]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
        ),
      ),
      'filter[versionString]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[id]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'fields[idfaDeclarations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'appStoreVersion',
                'attributesActionWithPreviousAd',
                'attributesAppInstallationToPreviousAd',
                'honorsLimitedAdTracking',
                'servesAds',
              ]),
            ),
          ),
        ),
      ),
      'fields[appStoreVersionLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[routingAppCoverages]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appStoreVersionPhasedReleases]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'appStoreVersion',
                'currentDayNumber',
                'phasedReleaseState',
                'startDate',
                'totalPauseDuration',
              ]),
            ),
          ),
        ),
      ),
      'fields[ageRatingDeclarations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appStoreReviewDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appStoreVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'fields[appStoreVersionSubmissions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('appStoreVersion'))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppStoreVersionsResponseSchema),
})

export const getV1AppsIdAvailableTerritoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[territories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TerritoriesResponseSchema),
})

export const getV1AppsIdBetaAppLocalizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaAppLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaAppLocalizationsResponseSchema),
})

export const getV1AppsIdBetaAppReviewDetailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaAppReviewDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaAppReviewDetailResponseSchema),
})

export const getV1AppsIdBetaGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaGroups]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaGroupsResponseSchema),
})

export const getV1AppsIdBetaLicenseAgreementHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaLicenseAgreements]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['agreementText', 'app']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaLicenseAgreementResponseSchema),
})

export const getV1AppsIdBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildsResponseSchema),
})

export const getV1AppsIdEndUserLicenseAgreementHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[endUserLicenseAgreements]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['agreementText', 'app', 'territories']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndUserLicenseAgreementResponseSchema),
})

export const getV1AppsIdGameCenterEnabledVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[platform]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
        ),
      ),
      'filter[versionString]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[id]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['versionString', '-versionString']))),
        ),
      ),
      'fields[gameCenterEnabledVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'app',
                'compatibleVersions',
                'iconAsset',
                'platform',
                'versionString',
              ]),
            ),
          ),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'compatibleVersions']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GameCenterEnabledVersionsResponseSchema),
})

export const getV1AppsIdInAppPurchasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[inAppPurchaseType]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'AUTOMATICALLY_RENEWABLE_SUBSCRIPTION',
                'NON_CONSUMABLE',
                'CONSUMABLE',
                'NON_RENEWING_SUBSCRIPTION',
                'FREE_SUBSCRIPTION',
              ]),
            ),
          ),
        ),
      ),
      'filter[canBeSubmitted]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'inAppPurchaseType',
                '-inAppPurchaseType',
                'productId',
                '-productId',
                'referenceName',
                '-referenceName',
              ]),
            ),
          ),
        ),
      ),
      'fields[inAppPurchases]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('apps'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InAppPurchasesResponseSchema),
})

export const getV1AppsIdPerfPowerMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[deviceType]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[metricType]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
          ),
        ),
      ),
      'filter[platform]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('IOS'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PerfPowerMetricsResponseSchema),
})

export const getV1AppsIdPreOrderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appPreOrders]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['app', 'appReleaseDate', 'preOrderAvailableDate'])),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPreOrderResponseSchema),
})

export const getV1AppsIdPreReleaseVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[preReleaseVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version']))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PreReleaseVersionsResponseSchema),
})

export const getV1AppsIdPricesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appPrices]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'priceTier']))),
        ),
      ),
      'fields[appPriceTiers]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('pricePoints'))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'priceTier']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppPricesResponseSchema),
})

export const deleteV1AppsIdRelationshipsBetaTestersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AppBetaTestersLinkagesRequestSchema),
})

export const getV1BetaAppLocalizationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[locale]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[app]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'fields[betaAppLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaAppLocalizationsResponseSchema),
})

export const postV1BetaAppLocalizationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BetaAppLocalizationCreateRequestSchema),
  response: Schema.toStandardSchemaV1(BetaAppLocalizationResponseSchema),
})

export const getV1BetaAppLocalizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaAppLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaAppLocalizationResponseSchema),
})

export const deleteV1BetaAppLocalizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1BetaAppLocalizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BetaAppLocalizationUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(BetaAppLocalizationResponseSchema),
})

export const getV1BetaAppLocalizationsIdAppHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppResponseSchema),
})

export const getV1BetaAppReviewDetailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[app]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      'fields[betaAppReviewDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaAppReviewDetailsResponseSchema),
})

export const getV1BetaAppReviewDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaAppReviewDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaAppReviewDetailResponseSchema),
})

export const patchV1BetaAppReviewDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BetaAppReviewDetailUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(BetaAppReviewDetailResponseSchema),
})

export const getV1BetaAppReviewDetailsIdAppHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppResponseSchema),
})

export const getV1BetaAppReviewSubmissionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[betaReviewState]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED']),
            ),
          ),
        ),
      ),
      'filter[build]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      'fields[betaAppReviewSubmissions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['betaReviewState', 'build']))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('build'))),
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaAppReviewSubmissionsResponseSchema),
})

export const postV1BetaAppReviewSubmissionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BetaAppReviewSubmissionCreateRequestSchema),
  response: Schema.toStandardSchemaV1(BetaAppReviewSubmissionResponseSchema),
})

export const getV1BetaAppReviewSubmissionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaAppReviewSubmissions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['betaReviewState', 'build']))),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('build'))),
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaAppReviewSubmissionResponseSchema),
})

export const getV1BetaAppReviewSubmissionsIdBuildHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildResponseSchema),
})

export const getV1BetaBuildLocalizationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[locale]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[build]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'fields[betaBuildLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew']))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('build'))),
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaBuildLocalizationsResponseSchema),
})

export const postV1BetaBuildLocalizationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BetaBuildLocalizationCreateRequestSchema),
  response: Schema.toStandardSchemaV1(BetaBuildLocalizationResponseSchema),
})

export const getV1BetaBuildLocalizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaBuildLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew']))),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('build'))),
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaBuildLocalizationResponseSchema),
})

export const deleteV1BetaBuildLocalizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1BetaBuildLocalizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BetaBuildLocalizationUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(BetaBuildLocalizationResponseSchema),
})

export const getV1BetaBuildLocalizationsIdBuildHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildResponseSchema),
})

export const getV1BetaGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[isInternalGroup]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[name]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[publicLink]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[publicLinkEnabled]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[publicLinkLimitEnabled]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[app]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[id]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[betaGroups]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'betaTesters', 'builds']))),
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'fields[betaTesters]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'limit[betaTesters]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[builds]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaGroupsResponseSchema),
})

export const postV1BetaGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BetaGroupCreateRequestSchema),
  response: Schema.toStandardSchemaV1(BetaGroupResponseSchema),
})

export const getV1BetaGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaGroups]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'betaTesters', 'builds']))),
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'fields[betaTesters]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'limit[betaTesters]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[builds]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaGroupResponseSchema),
})

export const deleteV1BetaGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1BetaGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BetaGroupUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(BetaGroupResponseSchema),
})

export const getV1BetaGroupsIdAppHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppResponseSchema),
})

export const getV1BetaGroupsIdBetaTestersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaTesters]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaTestersResponseSchema),
})

export const getV1BetaGroupsIdBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildsResponseSchema),
})

export const getV1BetaGroupsIdRelationshipsBetaTestersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaGroupBetaTestersLinkagesResponseSchema),
})

export const postV1BetaGroupsIdRelationshipsBetaTestersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BetaGroupBetaTestersLinkagesRequestSchema),
})

export const deleteV1BetaGroupsIdRelationshipsBetaTestersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BetaGroupBetaTestersLinkagesRequestSchema),
})

export const getV1BetaGroupsIdRelationshipsBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaGroupBuildsLinkagesResponseSchema),
})

export const postV1BetaGroupsIdRelationshipsBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BetaGroupBuildsLinkagesRequestSchema),
})

export const deleteV1BetaGroupsIdRelationshipsBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BetaGroupBuildsLinkagesRequestSchema),
})

export const getV1BetaLicenseAgreementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[app]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'fields[betaLicenseAgreements]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['agreementText', 'app']))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaLicenseAgreementsResponseSchema),
})

export const getV1BetaLicenseAgreementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaLicenseAgreements]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['agreementText', 'app']))),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('app'))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaLicenseAgreementResponseSchema),
})

export const patchV1BetaLicenseAgreementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BetaLicenseAgreementUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(BetaLicenseAgreementResponseSchema),
})

export const getV1BetaLicenseAgreementsIdAppHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppResponseSchema),
})

export const postV1BetaTesterInvitationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BetaTesterInvitationCreateRequestSchema),
  response: Schema.toStandardSchemaV1(BetaTesterInvitationResponseSchema),
})

export const getV1BetaTestersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[email]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[firstName]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[inviteType]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['EMAIL', 'PUBLIC_LINK']))),
        ),
      ),
      'filter[lastName]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[betaGroups]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[betaTesters]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['apps', 'betaGroups', 'builds']))),
        ),
      ),
      'fields[betaGroups]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'limit[apps]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[betaGroups]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[builds]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaTestersResponseSchema),
})

export const postV1BetaTestersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BetaTesterCreateRequestSchema),
  response: Schema.toStandardSchemaV1(BetaTesterResponseSchema),
})

export const getV1BetaTestersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaTesters]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['apps', 'betaGroups', 'builds']))),
        ),
      ),
      'fields[betaGroups]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'limit[apps]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[betaGroups]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[builds]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaTesterResponseSchema),
})

export const deleteV1BetaTestersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV1BetaTestersIdAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppsResponseSchema),
})

export const getV1BetaTestersIdBetaGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaGroups]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaGroupsResponseSchema),
})

export const getV1BetaTestersIdBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildsResponseSchema),
})

export const getV1BetaTestersIdRelationshipsAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaTesterAppsLinkagesResponseSchema),
})

export const deleteV1BetaTestersIdRelationshipsAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BetaTesterAppsLinkagesRequestSchema),
})

export const getV1BetaTestersIdRelationshipsBetaGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaTesterBetaGroupsLinkagesResponseSchema),
})

export const postV1BetaTestersIdRelationshipsBetaGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BetaTesterBetaGroupsLinkagesRequestSchema),
})

export const deleteV1BetaTestersIdRelationshipsBetaGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BetaTesterBetaGroupsLinkagesRequestSchema),
})

export const getV1BetaTestersIdRelationshipsBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaTesterBuildsLinkagesResponseSchema),
})

export const postV1BetaTestersIdRelationshipsBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BetaTesterBuildsLinkagesRequestSchema),
})

export const deleteV1BetaTestersIdRelationshipsBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BetaTesterBuildsLinkagesRequestSchema),
})

export const getV1BuildBetaDetailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[build]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[id]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'fields[buildBetaDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('build'))),
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildBetaDetailsResponseSchema),
})

export const getV1BuildBetaDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[buildBetaDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('build'))),
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildBetaDetailResponseSchema),
})

export const patchV1BuildBetaDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BuildBetaDetailUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(BuildBetaDetailResponseSchema),
})

export const getV1BuildBetaDetailsIdBuildHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildResponseSchema),
})

export const postV1BuildBetaNotificationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BuildBetaNotificationCreateRequestSchema),
  response: Schema.toStandardSchemaV1(BuildBetaNotificationResponseSchema),
})

export const getV1BuildsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[betaAppReviewSubmission.betaReviewState]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['WAITING_FOR_REVIEW', 'IN_REVIEW', 'REJECTED', 'APPROVED']),
            ),
          ),
        ),
      ),
      'filter[expired]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[preReleaseVersion.platform]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
        ),
      ),
      'filter[preReleaseVersion.version]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[processingState]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
          ),
        ),
      ),
      'filter[usesNonExemptEncryption]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[version]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[app]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[appStoreVersion]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[betaGroups]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[preReleaseVersion]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[id]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'preReleaseVersion',
                '-preReleaseVersion',
                'uploadedDate',
                '-uploadedDate',
                'version',
                '-version',
              ]),
            ),
          ),
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appEncryptionDeclarations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[betaAppReviewSubmissions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['betaReviewState', 'build']))),
        ),
      ),
      'fields[buildBetaDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
        ),
      ),
      'fields[buildIcons]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['iconAsset', 'iconType']))),
        ),
      ),
      'fields[perfPowerMetrics]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['deviceType', 'metricType', 'platform']))),
        ),
      ),
      'fields[preReleaseVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version']))),
        ),
      ),
      'fields[appStoreVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[diagnosticSignatures]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['diagnosticType', 'logs', 'signature', 'weight'])),
          ),
        ),
      ),
      'fields[betaTesters]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[betaBuildLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew']))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'limit[betaBuildLocalizations]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[icons]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[individualTesters]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildsResponseSchema),
})

export const getV1BuildsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[appEncryptionDeclarations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[betaAppReviewSubmissions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['betaReviewState', 'build']))),
        ),
      ),
      'fields[buildBetaDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
        ),
      ),
      'fields[buildIcons]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['iconAsset', 'iconType']))),
        ),
      ),
      'fields[perfPowerMetrics]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['deviceType', 'metricType', 'platform']))),
        ),
      ),
      'fields[preReleaseVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version']))),
        ),
      ),
      'fields[appStoreVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[diagnosticSignatures]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['diagnosticType', 'logs', 'signature', 'weight'])),
          ),
        ),
      ),
      'fields[betaTesters]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[betaBuildLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew']))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'limit[betaBuildLocalizations]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[icons]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[individualTesters]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildResponseSchema),
})

export const patchV1BuildsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BuildUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(BuildResponseSchema),
})

export const getV1BuildsIdAppHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppResponseSchema),
})

export const getV1BuildsIdAppEncryptionDeclarationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appEncryptionDeclarations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppEncryptionDeclarationResponseSchema),
})

export const getV1BuildsIdAppStoreVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[appStoreVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppStoreVersionResponseSchema),
})

export const getV1BuildsIdBetaAppReviewSubmissionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaAppReviewSubmissions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['betaReviewState', 'build']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaAppReviewSubmissionResponseSchema),
})

export const getV1BuildsIdBetaBuildLocalizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaBuildLocalizations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['build', 'locale', 'whatsNew']))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaBuildLocalizationsResponseSchema),
})

export const getV1BuildsIdBuildBetaDetailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[buildBetaDetails]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'autoNotifyEnabled',
                'build',
                'externalBuildState',
                'internalBuildState',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildBetaDetailResponseSchema),
})

export const getV1BuildsIdDiagnosticSignaturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[diagnosticType]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('DISK_WRITES'))),
        ),
      ),
      'fields[diagnosticSignatures]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['diagnosticType', 'logs', 'signature', 'weight'])),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DiagnosticSignaturesResponseSchema),
})

export const getV1BuildsIdIconsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[buildIcons]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['iconAsset', 'iconType']))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildIconsResponseSchema),
})

export const getV1BuildsIdIndividualTestersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[betaTesters]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BetaTestersResponseSchema),
})

export const getV1BuildsIdPerfPowerMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[deviceType]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[metricType]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
          ),
        ),
      ),
      'filter[platform]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('IOS'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PerfPowerMetricsResponseSchema),
})

export const getV1BuildsIdPreReleaseVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[preReleaseVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PrereleaseVersionResponseSchema),
})

export const getV1BuildsIdRelationshipsAppEncryptionDeclarationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BuildAppEncryptionDeclarationLinkageResponseSchema),
})

export const patchV1BuildsIdRelationshipsAppEncryptionDeclarationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BuildAppEncryptionDeclarationLinkageRequestSchema),
})

export const postV1BuildsIdRelationshipsBetaGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BuildBetaGroupsLinkagesRequestSchema),
})

export const deleteV1BuildsIdRelationshipsBetaGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BuildBetaGroupsLinkagesRequestSchema),
})

export const getV1BuildsIdRelationshipsIndividualTestersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildIndividualTestersLinkagesResponseSchema),
})

export const postV1BuildsIdRelationshipsIndividualTestersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BuildIndividualTestersLinkagesRequestSchema),
})

export const deleteV1BuildsIdRelationshipsIndividualTestersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BuildIndividualTestersLinkagesRequestSchema),
})

export const postV1BundleIdCapabilitiesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BundleIdCapabilityCreateRequestSchema),
  response: Schema.toStandardSchemaV1(BundleIdCapabilityResponseSchema),
})

export const deleteV1BundleIdCapabilitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1BundleIdCapabilitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BundleIdCapabilityUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(BundleIdCapabilityResponseSchema),
})

export const getV1BundleIdsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[identifier]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[name]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[platform]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS']))),
        ),
      ),
      'filter[seedId]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[id]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[bundleIds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['app', 'bundleIdCapabilities', 'profiles'])),
          ),
        ),
      ),
      'fields[bundleIdCapabilities]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['bundleId', 'capabilityType', 'settings'])),
          ),
        ),
      ),
      'fields[profiles]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'limit[bundleIdCapabilities]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[profiles]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BundleIdsResponseSchema),
})

export const postV1BundleIdsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BundleIdCreateRequestSchema),
  response: Schema.toStandardSchemaV1(BundleIdResponseSchema),
})

export const getV1BundleIdsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[bundleIds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['app', 'bundleIdCapabilities', 'profiles'])),
          ),
        ),
      ),
      'fields[bundleIdCapabilities]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['bundleId', 'capabilityType', 'settings'])),
          ),
        ),
      ),
      'fields[profiles]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'limit[bundleIdCapabilities]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[profiles]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BundleIdResponseSchema),
})

export const deleteV1BundleIdsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1BundleIdsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BundleIdUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(BundleIdResponseSchema),
})

export const getV1BundleIdsIdAppHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppResponseSchema),
})

export const getV1BundleIdsIdBundleIdCapabilitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[bundleIdCapabilities]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['bundleId', 'capabilityType', 'settings'])),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BundleIdCapabilitiesResponseSchema),
})

export const getV1BundleIdsIdProfilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[profiles]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProfilesResponseSchema),
})

export const getV1CertificatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[certificateType]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'filter[displayName]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[serialNumber]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[id]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[certificates]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CertificatesResponseSchema),
})

export const postV1CertificatesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CertificateCreateRequestSchema),
  response: Schema.toStandardSchemaV1(CertificateResponseSchema),
})

export const getV1CertificatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[certificates]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CertificateResponseSchema),
})

export const deleteV1CertificatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV1DevicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[name]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[platform]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS']))),
        ),
      ),
      'filter[status]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['ENABLED', 'DISABLED']))),
        ),
      ),
      'filter[udid]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[id]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[devices]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DevicesResponseSchema),
})

export const postV1DevicesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeviceCreateRequestSchema),
  response: Schema.toStandardSchemaV1(DeviceResponseSchema),
})

export const getV1DevicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[devices]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeviceResponseSchema),
})

export const patchV1DevicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(DeviceUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(DeviceResponseSchema),
})

export const getV1DiagnosticSignaturesIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DiagnosticLogsResponseSchema),
})

export const postV1EndUserLicenseAgreementsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EndUserLicenseAgreementCreateRequestSchema),
  response: Schema.toStandardSchemaV1(EndUserLicenseAgreementResponseSchema),
})

export const getV1EndUserLicenseAgreementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[endUserLicenseAgreements]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['agreementText', 'app', 'territories']))),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'territories']))),
        ),
      ),
      'fields[territories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
        ),
      ),
      'limit[territories]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndUserLicenseAgreementResponseSchema),
})

export const deleteV1EndUserLicenseAgreementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1EndUserLicenseAgreementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(EndUserLicenseAgreementUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(EndUserLicenseAgreementResponseSchema),
})

export const getV1EndUserLicenseAgreementsIdTerritoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[territories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TerritoriesResponseSchema),
})

export const getV1FinanceReportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[regionCode]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      'filter[reportDate]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      'filter[reportType]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Literals(['FINANCIAL', 'FINANCE_DETAIL']))),
      ),
      'filter[vendorNumber]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
})

export const getV1GameCenterEnabledVersionsIdCompatibleVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[platform]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
        ),
      ),
      'filter[versionString]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[app]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[id]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['versionString', '-versionString']))),
        ),
      ),
      'fields[gameCenterEnabledVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'app',
                'compatibleVersions',
                'iconAsset',
                'platform',
                'versionString',
              ]),
            ),
          ),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'compatibleVersions']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GameCenterEnabledVersionsResponseSchema),
})

export const getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      GameCenterEnabledVersionCompatibleVersionsLinkagesResponseSchema,
    ),
  },
)

export const postV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
    json: Schema.toStandardSchemaV1(
      GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema,
    ),
  })

export const deleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
    json: Schema.toStandardSchemaV1(
      GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema,
    ),
  })

export const patchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
    json: Schema.toStandardSchemaV1(
      GameCenterEnabledVersionCompatibleVersionsLinkagesRequestSchema,
    ),
  })

export const postV1IdfaDeclarationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(IdfaDeclarationCreateRequestSchema),
  response: Schema.toStandardSchemaV1(IdfaDeclarationResponseSchema),
})

export const deleteV1IdfaDeclarationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1IdfaDeclarationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(IdfaDeclarationUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(IdfaDeclarationResponseSchema),
})

export const getV1InAppPurchasesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[inAppPurchases]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['apps', 'inAppPurchaseType', 'productId', 'referenceName', 'state']),
            ),
          ),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('apps'))),
        ),
      ),
      'limit[apps]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InAppPurchaseResponseSchema),
})

export const getV1PreReleaseVersionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[builds.expired]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[builds.processingState]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['PROCESSING', 'FAILED', 'INVALID', 'VALID'])),
          ),
        ),
      ),
      'filter[platform]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['IOS', 'MAC_OS', 'TV_OS']))),
        ),
      ),
      'filter[version]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[app]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['version', '-version']))),
        ),
      ),
      'fields[preReleaseVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version']))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'builds']))),
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'limit[builds]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PreReleaseVersionsResponseSchema),
})

export const getV1PreReleaseVersionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[preReleaseVersions]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'builds', 'platform', 'version']))),
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['app', 'builds']))),
        ),
      ),
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'limit[builds]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PrereleaseVersionResponseSchema),
})

export const getV1PreReleaseVersionsIdAppHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppResponseSchema),
})

export const getV1PreReleaseVersionsIdBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[builds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildsResponseSchema),
})

export const getV1ProfilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[name]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[profileState]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['ACTIVE', 'INVALID']))),
        ),
      ),
      'filter[profileType]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
          ),
        ),
      ),
      'filter[id]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[profiles]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['bundleId', 'certificates', 'devices']))),
        ),
      ),
      'fields[certificates]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[devices]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
        ),
      ),
      'fields[bundleIds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'limit[certificates]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[devices]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProfilesResponseSchema),
})

export const postV1ProfilesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProfileCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ProfileResponseSchema),
})

export const getV1ProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[profiles]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['bundleId', 'certificates', 'devices']))),
        ),
      ),
      'fields[certificates]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'fields[devices]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
        ),
      ),
      'fields[bundleIds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'limit[certificates]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
      'limit[devices]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProfileResponseSchema),
})

export const deleteV1ProfilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV1ProfilesIdBundleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[bundleIds]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BundleIdResponseSchema),
})

export const getV1ProfilesIdCertificatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[certificates]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CertificatesResponseSchema),
})

export const getV1ProfilesIdDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[devices]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'addedDate',
                'deviceClass',
                'model',
                'name',
                'platform',
                'status',
                'udid',
              ]),
            ),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DevicesResponseSchema),
})

export const postV1RoutingAppCoveragesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RoutingAppCoverageCreateRequestSchema),
  response: Schema.toStandardSchemaV1(RoutingAppCoverageResponseSchema),
})

export const getV1RoutingAppCoveragesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[routingAppCoverages]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('appStoreVersion'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RoutingAppCoverageResponseSchema),
})

export const deleteV1RoutingAppCoveragesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1RoutingAppCoveragesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(RoutingAppCoverageUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(RoutingAppCoverageResponseSchema),
})

export const getV1SalesReportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[frequency]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Literals(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY']))),
      ),
      'filter[reportDate]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[reportSubType]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Literals(['SUMMARY', 'DETAILED', 'OPT_IN']))),
      ),
      'filter[reportType]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'SALES',
              'PRE_ORDER',
              'NEWSSTAND',
              'SUBSCRIPTION',
              'SUBSCRIPTION_EVENT',
              'SUBSCRIBER',
            ]),
          ),
        ),
      ),
      'filter[vendorNumber]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      'filter[version]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const getV1TerritoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[territories]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('currency'))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TerritoriesResponseSchema),
})

export const getV1UserInvitationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[email]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[roles]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'filter[visibleApps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['email', '-email', 'lastName', '-lastName'])),
          ),
        ),
      ),
      'fields[userInvitations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('visibleApps'))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'limit[visibleApps]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserInvitationsResponseSchema),
})

export const postV1UserInvitationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserInvitationCreateRequestSchema),
  response: Schema.toStandardSchemaV1(UserInvitationResponseSchema),
})

export const getV1UserInvitationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[userInvitations]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('visibleApps'))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'limit[visibleApps]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserInvitationResponseSchema),
})

export const deleteV1UserInvitationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV1UserInvitationsIdVisibleAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppsResponseSchema),
})

export const getV1UsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[roles]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      'filter[username]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[visibleApps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['lastName', '-lastName', 'username', '-username'])),
          ),
        ),
      ),
      'fields[users]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('visibleApps'))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'limit[visibleApps]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UsersResponseSchema),
})

export const getV1UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[users]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('visibleApps'))),
        ),
      ),
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      'limit[visibleApps]': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const deleteV1UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchV1UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UserUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(UserResponseSchema),
})

export const getV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserVisibleAppsLinkagesResponseSchema),
})

export const postV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UserVisibleAppsLinkagesRequestSchema),
})

export const deleteV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UserVisibleAppsLinkagesRequestSchema),
})

export const patchV1UsersIdRelationshipsVisibleAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UserVisibleAppsLinkagesRequestSchema),
})

export const getV1UsersIdVisibleAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'fields[apps]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AppsResponseSchema),
})
