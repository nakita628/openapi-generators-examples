import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-requested-verification-code': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LegalEntityInfoRequiredTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legalEntities/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-requested-verification-code': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LegalEntityInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/acceptedTermsOfServiceDocument/:termsofserviceacceptancereference',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, termsofserviceacceptancereference: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ termsOfServiceDocumentFormat: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/businessLines',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/checkTaxElectronicDeliveryConsent',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/checkVerificationErrors',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/confirmDataReview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/onboardingLinks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(OnboardingLinkInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/pciQuestionnaires',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/generatePciTemplates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GeneratePciDescriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/signPciTemplates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PciSigningRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/pciQuestionnaires/signingRequired',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CalculatePciStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/pciQuestionnaires/:pciid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, pciid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/setTaxElectronicDeliveryConsent',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SetTaxElectronicDeliveryConsentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/termsOfService',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GetTermsOfServiceDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legalEntities/:id/termsOfService/:termsofservicedocumentid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, termsofservicedocumentid: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AcceptTermsOfServiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/termsOfServiceAcceptanceInfos',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legalEntities/:id/termsOfServiceStatus',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legalEntities/:id/requestPeriodicReview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
