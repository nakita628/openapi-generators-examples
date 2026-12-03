import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('header', z.object({ 'x-requested-verification-code': z.string().exactOptional() })),
    sValidator('json', LegalEntityInfoRequiredTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/legalEntities/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/legalEntities/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-requested-verification-code': z.string().exactOptional() })),
    sValidator('json', LegalEntityInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/acceptedTermsOfServiceDocument/:termsofserviceacceptancereference',
    sValidator(
      'param',
      z.object({ id: z.string(), termsofserviceacceptancereference: z.string() }),
    ),
    sValidator('query', z.object({ termsOfServiceDocumentFormat: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/businessLines',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/checkTaxElectronicDeliveryConsent',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/checkVerificationErrors',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/confirmDataReview',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/onboardingLinks',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', OnboardingLinkInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/pciQuestionnaires',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/generatePciTemplates',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', GeneratePciDescriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/signPciTemplates',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', PciSigningRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/signingRequired',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CalculatePciStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/pciQuestionnaires/:pciid',
    sValidator('param', z.object({ id: z.string(), pciid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/setTaxElectronicDeliveryConsent',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', SetTaxElectronicDeliveryConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/termsOfService',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', GetTermsOfServiceDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legalEntities/:id/termsOfService/:termsofservicedocumentid',
    sValidator('param', z.object({ id: z.string(), termsofservicedocumentid: z.string() })),
    sValidator('json', AcceptTermsOfServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/termsOfServiceAcceptanceInfos',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/termsOfServiceStatus',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/requestPeriodicReview',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
