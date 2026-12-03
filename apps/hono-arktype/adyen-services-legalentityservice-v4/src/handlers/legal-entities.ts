import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AcceptTermsOfServiceRequestSchema,
  CalculatePciStatusRequestSchema,
  GeneratePciDescriptionRequestSchema,
  GetTermsOfServiceDocumentRequestSchema,
  LegalEntityInfoSchema,
  LegalEntityInfoRequiredTypeSchema,
  OnboardingLinkInfoSchema,
  PciSigningRequestSchema,
  SetTaxElectronicDeliveryConsentRequestSchema,
} from '../components'

export const legalEntitiesHandler = new Hono()
  .post(
    '/legalEntities',
    sValidator('header', type({ 'x-requested-verification-code?': 'string' })),
    sValidator('json', LegalEntityInfoRequiredTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/legalEntities/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/legalEntities/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-requested-verification-code?': 'string' })),
    sValidator('json', LegalEntityInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/acceptedTermsOfServiceDocument/:termsofserviceacceptancereference',
    sValidator('param', type({ id: 'string', termsofserviceacceptancereference: 'string' })),
    sValidator('query', type({ 'termsOfServiceDocumentFormat?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/legalEntities/:id/businessLines', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/legalEntities/:id/checkTaxElectronicDeliveryConsent',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/checkVerificationErrors',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/confirmDataReview',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/onboardingLinks',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', OnboardingLinkInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/pciQuestionnaires',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/generatePciTemplates',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', GeneratePciDescriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/signPciTemplates',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PciSigningRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/signingRequired',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', CalculatePciStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/pciQuestionnaires/:pciid',
    sValidator('param', type({ id: 'string', pciid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/setTaxElectronicDeliveryConsent',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SetTaxElectronicDeliveryConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/termsOfService',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', GetTermsOfServiceDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legalEntities/:id/termsOfService/:termsofservicedocumentid',
    sValidator('param', type({ id: 'string', termsofservicedocumentid: 'string' })),
    sValidator('json', AcceptTermsOfServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/termsOfServiceAcceptanceInfos',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/termsOfServiceStatus',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/requestPeriodicReview',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
