import { Elysia } from 'elysia'
import {
  ACHAccountIdentifierSchema,
  AccountIdentifiersSchema,
  AccountPartySchema,
  AccountTypeSchema,
  AccountVerificationCountrySchema,
  AccountVerificationReportResponseSchema,
  AccountVerificationRoutesRequestSchema,
  AccountVerificationRoutesResponseSchema,
  BACSAccountIdentifierSchema,
  BSBAccountIdentifierSchema,
  DefaultErrorResponseEntitySchema,
  EFTAccountIdentifierSchema,
  IBANAccountIdentifierSchema,
  IdentitySchema,
  InvalidFieldSchema,
  PartyRoleSchema,
  ProviderSchema,
  RIXAccountIdentifierSchema,
  RouteSchema,
  VerifiedAccountSchema,
} from '../../components/schemas'
import { AccountverificationModel } from './model'

export const accountverification = new Elysia()
  .model({
    ACHAccountIdentifier: ACHAccountIdentifierSchema,
    AccountIdentifiers: AccountIdentifiersSchema,
    AccountParty: AccountPartySchema,
    AccountType: AccountTypeSchema,
    AccountVerificationCountry: AccountVerificationCountrySchema,
    AccountVerificationReportResponse: AccountVerificationReportResponseSchema,
    AccountVerificationRoutesRequest: AccountVerificationRoutesRequestSchema,
    AccountVerificationRoutesResponse: AccountVerificationRoutesResponseSchema,
    BACSAccountIdentifier: BACSAccountIdentifierSchema,
    BSBAccountIdentifier: BSBAccountIdentifierSchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    EFTAccountIdentifier: EFTAccountIdentifierSchema,
    IBANAccountIdentifier: IBANAccountIdentifierSchema,
    Identity: IdentitySchema,
    InvalidField: InvalidFieldSchema,
    PartyRole: PartyRoleSchema,
    Provider: ProviderSchema,
    RIXAccountIdentifier: RIXAccountIdentifierSchema,
    Route: RouteSchema,
    VerifiedAccount: VerifiedAccountSchema,
  })
  .get('/accountVerification/reports/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountverificationModel.getAccountVerificationReportsCodeParams,
    response: {
      200: 'AccountVerificationReportResponse',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      404: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      429: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Account Verification'],
      summary: 'Get account verification report',
      description:
        'Get the account verification report using a unique code from a successful open banking connection. This report provides identity verification and bank account details.',
      operationId: 'get-accountVerification-reports-code',
    },
  })
  .post('/accountVerification/routes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountVerificationRoutesRequest',
    response: {
      200: 'AccountVerificationRoutesResponse',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      429: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Account Verification'],
      summary: 'Create routes for account verification',
      description:
        'Create a list of routes for verifying bank accounts of third-party individuals. Successful connections generate a unique code used for requesting bank reports and verifying identity.',
      operationId: 'post-accountVerification-routes',
    },
  })
