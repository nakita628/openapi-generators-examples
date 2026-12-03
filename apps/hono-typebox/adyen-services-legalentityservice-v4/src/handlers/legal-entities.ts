import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'header',
      Type.Object({ 'x-requested-verification-code': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', LegalEntityInfoRequiredTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/legalEntities/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/legalEntities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-verification-code': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', LegalEntityInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/acceptedTermsOfServiceDocument/:termsofserviceacceptancereference',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), termsofserviceacceptancereference: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({ termsOfServiceDocumentFormat: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/businessLines',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/checkTaxElectronicDeliveryConsent',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/checkVerificationErrors',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/confirmDataReview',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/onboardingLinks',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', OnboardingLinkInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/pciQuestionnaires',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/generatePciTemplates',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', GeneratePciDescriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/signPciTemplates',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PciSigningRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/signingRequired',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CalculatePciStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/pciQuestionnaires/:pciid',
    tbValidator('param', Type.Object({ id: Type.String(), pciid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/setTaxElectronicDeliveryConsent',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SetTaxElectronicDeliveryConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/termsOfService',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', GetTermsOfServiceDocumentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legalEntities/:id/termsOfService/:termsofservicedocumentid',
    tbValidator(
      'param',
      Type.Object({ id: Type.String(), termsofservicedocumentid: Type.String() }),
    ),
    tbValidator('json', AcceptTermsOfServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/termsOfServiceAcceptanceInfos',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/termsOfServiceStatus',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/requestPeriodicReview',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
