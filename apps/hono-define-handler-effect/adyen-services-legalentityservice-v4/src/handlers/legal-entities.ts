import { Hono } from 'hono'
import {
  postLegalEntitiesHandler,
  getLegalEntitiesIdHandler,
  patchLegalEntitiesIdHandler,
  getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceHandler,
  getLegalEntitiesIdBusinessLinesHandler,
  postLegalEntitiesIdCheckTaxElectronicDeliveryConsentHandler,
  postLegalEntitiesIdCheckVerificationErrorsHandler,
  postLegalEntitiesIdConfirmDataReviewHandler,
  postLegalEntitiesIdOnboardingLinksHandler,
  getLegalEntitiesIdPciQuestionnairesHandler,
  postLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesHandler,
  postLegalEntitiesIdPciQuestionnairesSignPciTemplatesHandler,
  postLegalEntitiesIdPciQuestionnairesSigningRequiredHandler,
  getLegalEntitiesIdPciQuestionnairesPciidHandler,
  postLegalEntitiesIdSetTaxElectronicDeliveryConsentHandler,
  postLegalEntitiesIdTermsOfServiceHandler,
  patchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidHandler,
  getLegalEntitiesIdTermsOfServiceAcceptanceInfosHandler,
  getLegalEntitiesIdTermsOfServiceStatusHandler,
  postLegalEntitiesIdRequestPeriodicReviewHandler,
} from '../routes'

export const legalEntitiesHandler = new Hono()
  .post(
    '/legalEntities',
    postLegalEntitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/legalEntities/:id',
    getLegalEntitiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/legalEntities/:id',
    patchLegalEntitiesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/legalEntities/:id/acceptedTermsOfServiceDocument/:termsofserviceacceptancereference',
    getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/legalEntities/:id/businessLines',
    getLegalEntitiesIdBusinessLinesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/legalEntities/:id/checkTaxElectronicDeliveryConsent',
    postLegalEntitiesIdCheckTaxElectronicDeliveryConsentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/legalEntities/:id/checkVerificationErrors',
    postLegalEntitiesIdCheckVerificationErrorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/legalEntities/:id/confirmDataReview',
    postLegalEntitiesIdConfirmDataReviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/legalEntities/:id/onboardingLinks',
    postLegalEntitiesIdOnboardingLinksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/legalEntities/:id/pciQuestionnaires',
    getLegalEntitiesIdPciQuestionnairesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/generatePciTemplates',
    postLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/signPciTemplates',
    postLegalEntitiesIdPciQuestionnairesSignPciTemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/signingRequired',
    postLegalEntitiesIdPciQuestionnairesSigningRequiredHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/legalEntities/:id/pciQuestionnaires/:pciid',
    getLegalEntitiesIdPciQuestionnairesPciidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/legalEntities/:id/setTaxElectronicDeliveryConsent',
    postLegalEntitiesIdSetTaxElectronicDeliveryConsentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/legalEntities/:id/termsOfService',
    postLegalEntitiesIdTermsOfServiceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/legalEntities/:id/termsOfService/:termsofservicedocumentid',
    patchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/legalEntities/:id/termsOfServiceAcceptanceInfos',
    getLegalEntitiesIdTermsOfServiceAcceptanceInfosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/legalEntities/:id/termsOfServiceStatus',
    getLegalEntitiesIdTermsOfServiceStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/legalEntities/:id/requestPeriodicReview',
    postLegalEntitiesIdRequestPeriodicReviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
