import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('header', v.partial(v.object({ 'x-requested-verification-code': v.string() }))),
    sValidator('json', LegalEntityInfoRequiredTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/legalEntities/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/legalEntities/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-requested-verification-code': v.string() }))),
    sValidator('json', LegalEntityInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/acceptedTermsOfServiceDocument/:termsofserviceacceptancereference',
    sValidator(
      'param',
      v.object({ id: v.string(), termsofserviceacceptancereference: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ termsOfServiceDocumentFormat: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/businessLines',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/checkTaxElectronicDeliveryConsent',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/checkVerificationErrors',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/confirmDataReview',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/onboardingLinks',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', OnboardingLinkInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/pciQuestionnaires',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/generatePciTemplates',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', GeneratePciDescriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/signPciTemplates',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', PciSigningRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/signingRequired',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', CalculatePciStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/pciQuestionnaires/:pciid',
    sValidator('param', v.object({ id: v.string(), pciid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/setTaxElectronicDeliveryConsent',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', SetTaxElectronicDeliveryConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/termsOfService',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', GetTermsOfServiceDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legalEntities/:id/termsOfService/:termsofservicedocumentid',
    sValidator('param', v.object({ id: v.string(), termsofservicedocumentid: v.string() })),
    sValidator('json', AcceptTermsOfServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/termsOfServiceAcceptanceInfos',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/termsOfServiceStatus',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/requestPeriodicReview',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
