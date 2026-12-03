import { Elysia } from 'elysia'
import {
  CityNoDescriptionSchema,
  CompanyInputSchema,
  CompanyValidationSchema,
  ErrorSchema,
  FailureStatusCodeSchema,
  IdentityValidationSchema,
  IdentityValidationCompanySchema,
  IdentityValidationIdSchema,
  IdentityValidationRecipientSchema,
  IdentityValidationWritableSchema,
  PrimaryLineUsSchema,
  RecipientSchema,
  RecipientInputSchema,
  RecipientValidationSchema,
  SecondaryLineSchema,
  UrbanizationSchema,
  ZipCodeSchema,
} from '../../components/schemas'
import { IdentityValidationModel } from './model'

export const identityValidation = new Elysia()
  .model({
    CityNoDescription: CityNoDescriptionSchema,
    CompanyInput: CompanyInputSchema,
    CompanyValidation: CompanyValidationSchema,
    Error: ErrorSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    IdentityValidation: IdentityValidationSchema,
    IdentityValidationCompany: IdentityValidationCompanySchema,
    IdentityValidationId: IdentityValidationIdSchema,
    IdentityValidationRecipient: IdentityValidationRecipientSchema,
    IdentityValidationWritable: IdentityValidationWritableSchema,
    PrimaryLineUs: PrimaryLineUsSchema,
    Recipient: RecipientSchema,
    RecipientInput: RecipientInputSchema,
    RecipientValidation: RecipientValidationSchema,
    SecondaryLine: SecondaryLineSchema,
    Urbanization: UrbanizationSchema,
    ZipCode: ZipCodeSchema,
  })
  .post('/identity_validation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdentityValidationWritable',
    response: { 200: 'IdentityValidation', default: 'Error' },
    detail: {
      tags: ['Identity Validation'],
      summary: 'Identity Validation',
      description: 'Validates whether a given name is associated with an address.',
      operationId: 'identity_validation',
    },
  })
