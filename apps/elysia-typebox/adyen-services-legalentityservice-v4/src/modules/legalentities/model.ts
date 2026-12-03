import { t, type UnwrapSchema } from 'elysia'

export const LegalentitiesModel = {
  postLegalEntitiesHeaders: t.Object({ 'x-requested-verification-code': t.Optional(t.String()) }),
  getLegalEntitiesIdParams: t.Object({ id: t.String() }),
  patchLegalEntitiesIdParams: t.Object({ id: t.String() }),
  patchLegalEntitiesIdHeaders: t.Object({
    'x-requested-verification-code': t.Optional(t.String()),
  }),
  getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceParams: t.Object(
    { id: t.String(), termsofserviceacceptancereference: t.String() },
  ),
  getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQuery: t.Object({
    termsOfServiceDocumentFormat: t.Optional(t.String()),
  }),
  getLegalEntitiesIdBusinessLinesParams: t.Object({ id: t.String() }),
  postLegalEntitiesIdCheckTaxElectronicDeliveryConsentParams: t.Object({ id: t.String() }),
  postLegalEntitiesIdCheckVerificationErrorsParams: t.Object({ id: t.String() }),
  postLegalEntitiesIdConfirmDataReviewParams: t.Object({ id: t.String() }),
  postLegalEntitiesIdOnboardingLinksParams: t.Object({ id: t.String() }),
  getLegalEntitiesIdPciQuestionnairesParams: t.Object({ id: t.String() }),
  postLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesParams: t.Object({ id: t.String() }),
  postLegalEntitiesIdPciQuestionnairesSignPciTemplatesParams: t.Object({ id: t.String() }),
  postLegalEntitiesIdPciQuestionnairesSigningRequiredParams: t.Object({ id: t.String() }),
  getLegalEntitiesIdPciQuestionnairesPciidParams: t.Object({ id: t.String(), pciid: t.String() }),
  postLegalEntitiesIdSetTaxElectronicDeliveryConsentParams: t.Object({ id: t.String() }),
  postLegalEntitiesIdTermsOfServiceParams: t.Object({ id: t.String() }),
  patchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidParams: t.Object({
    id: t.String(),
    termsofservicedocumentid: t.String(),
  }),
  getLegalEntitiesIdTermsOfServiceAcceptanceInfosParams: t.Object({ id: t.String() }),
  getLegalEntitiesIdTermsOfServiceStatusParams: t.Object({ id: t.String() }),
  postLegalEntitiesIdRequestPeriodicReviewParams: t.Object({ id: t.String() }),
} as const

export type LegalentitiesModel = {
  [k in keyof typeof LegalentitiesModel]: UnwrapSchema<(typeof LegalentitiesModel)[k]>
}
