import { Elysia, t } from 'elysia'
import {
  AcceptTermsOfServiceRequestSchema,
  AcceptTermsOfServiceResponseSchema,
  AddressSchema,
  AmountSchema,
  BirthDataSchema,
  BusinessLineSchema,
  BusinessLinesSchema,
  CalculatePciStatusRequestSchema,
  CalculatePciStatusResponseSchema,
  CalculateTermsOfServiceStatusResponseSchema,
  CapabilityProblemSchema,
  CapabilityProblemEntitySchema,
  CapabilityProblemEntityRecursiveSchema,
  CapabilitySettingsSchema,
  CheckTaxElectronicDeliveryConsentResponseSchema,
  DataReviewConfirmationResponseSchema,
  DocumentPageSchema,
  DocumentReferenceSchema,
  EntityReferenceSchema,
  FinancialReportSchema,
  FinancierSchema,
  GeneratePciDescriptionRequestSchema,
  GeneratePciDescriptionResponseSchema,
  GetAcceptedTermsOfServiceDocumentResponseSchema,
  GetPciQuestionnaireInfosResponseSchema,
  GetPciQuestionnaireResponseSchema,
  GetTermsOfServiceAcceptanceInfosResponseSchema,
  GetTermsOfServiceDocumentRequestSchema,
  GetTermsOfServiceDocumentResponseSchema,
  IdentificationDataSchema,
  IndividualSchema,
  LegalEntitySchema,
  LegalEntityAssociationSchema,
  LegalEntityCapabilitySchema,
  LegalEntityInfoSchema,
  LegalEntityInfoRequiredTypeSchema,
  NameSchema,
  OnboardingLinkSchema,
  OnboardingLinkInfoSchema,
  OnboardingLinkSettingsSchema,
  OrganizationSchema,
  PciDocumentInfoSchema,
  PciSigningRequestSchema,
  PciSigningResponseSchema,
  PhoneNumberSchema,
  RemediatingActionSchema,
  ServiceErrorSchema,
  SetTaxElectronicDeliveryConsentRequestSchema,
  SoleProprietorshipSchema,
  SourceOfFundsSchema,
  StockDataSchema,
  SupportSchema,
  SupportingEntityCapabilitySchema,
  TaxInformationSchema,
  TaxReportingClassificationSchema,
  TermsOfServiceAcceptanceInfoSchema,
  TransferInstrumentReferenceSchema,
  TrustSchema,
  UndefinedBeneficiarySchema,
  UnincorporatedPartnershipSchema,
  VerificationDeadlineSchema,
  VerificationErrorSchema,
  VerificationErrorRecursiveSchema,
  VerificationErrorsSchema,
  WebDataSchema,
  WebDataExemptionSchema,
} from '../../components/schemas'
import { LegalentitiesModel } from './model'

export const legalentities = new Elysia()
  .model({
    AcceptTermsOfServiceRequest: AcceptTermsOfServiceRequestSchema,
    AcceptTermsOfServiceResponse: AcceptTermsOfServiceResponseSchema,
    Address: AddressSchema,
    Amount: AmountSchema,
    BirthData: BirthDataSchema,
    BusinessLine: BusinessLineSchema,
    BusinessLines: BusinessLinesSchema,
    CalculatePciStatusRequest: CalculatePciStatusRequestSchema,
    CalculatePciStatusResponse: CalculatePciStatusResponseSchema,
    CalculateTermsOfServiceStatusResponse: CalculateTermsOfServiceStatusResponseSchema,
    CapabilityProblem: CapabilityProblemSchema,
    CapabilityProblemEntity: CapabilityProblemEntitySchema,
    CapabilityProblemEntityRecursive: CapabilityProblemEntityRecursiveSchema,
    CapabilitySettings: CapabilitySettingsSchema,
    CheckTaxElectronicDeliveryConsentResponse: CheckTaxElectronicDeliveryConsentResponseSchema,
    DataReviewConfirmationResponse: DataReviewConfirmationResponseSchema,
    DocumentPage: DocumentPageSchema,
    DocumentReference: DocumentReferenceSchema,
    EntityReference: EntityReferenceSchema,
    FinancialReport: FinancialReportSchema,
    Financier: FinancierSchema,
    GeneratePciDescriptionRequest: GeneratePciDescriptionRequestSchema,
    GeneratePciDescriptionResponse: GeneratePciDescriptionResponseSchema,
    GetAcceptedTermsOfServiceDocumentResponse: GetAcceptedTermsOfServiceDocumentResponseSchema,
    GetPciQuestionnaireInfosResponse: GetPciQuestionnaireInfosResponseSchema,
    GetPciQuestionnaireResponse: GetPciQuestionnaireResponseSchema,
    GetTermsOfServiceAcceptanceInfosResponse: GetTermsOfServiceAcceptanceInfosResponseSchema,
    GetTermsOfServiceDocumentRequest: GetTermsOfServiceDocumentRequestSchema,
    GetTermsOfServiceDocumentResponse: GetTermsOfServiceDocumentResponseSchema,
    IdentificationData: IdentificationDataSchema,
    Individual: IndividualSchema,
    LegalEntity: LegalEntitySchema,
    LegalEntityAssociation: LegalEntityAssociationSchema,
    LegalEntityCapability: LegalEntityCapabilitySchema,
    LegalEntityInfo: LegalEntityInfoSchema,
    LegalEntityInfoRequiredType: LegalEntityInfoRequiredTypeSchema,
    Name: NameSchema,
    OnboardingLink: OnboardingLinkSchema,
    OnboardingLinkInfo: OnboardingLinkInfoSchema,
    OnboardingLinkSettings: OnboardingLinkSettingsSchema,
    Organization: OrganizationSchema,
    PciDocumentInfo: PciDocumentInfoSchema,
    PciSigningRequest: PciSigningRequestSchema,
    PciSigningResponse: PciSigningResponseSchema,
    PhoneNumber: PhoneNumberSchema,
    RemediatingAction: RemediatingActionSchema,
    ServiceError: ServiceErrorSchema,
    SetTaxElectronicDeliveryConsentRequest: SetTaxElectronicDeliveryConsentRequestSchema,
    SoleProprietorship: SoleProprietorshipSchema,
    SourceOfFunds: SourceOfFundsSchema,
    StockData: StockDataSchema,
    Support: SupportSchema,
    SupportingEntityCapability: SupportingEntityCapabilitySchema,
    TaxInformation: TaxInformationSchema,
    TaxReportingClassification: TaxReportingClassificationSchema,
    TermsOfServiceAcceptanceInfo: TermsOfServiceAcceptanceInfoSchema,
    TransferInstrumentReference: TransferInstrumentReferenceSchema,
    Trust: TrustSchema,
    UndefinedBeneficiary: UndefinedBeneficiarySchema,
    UnincorporatedPartnership: UnincorporatedPartnershipSchema,
    VerificationDeadline: VerificationDeadlineSchema,
    VerificationError: VerificationErrorSchema,
    VerificationErrorRecursive: VerificationErrorRecursiveSchema,
    VerificationErrors: VerificationErrorsSchema,
    WebData: WebDataSchema,
    WebDataExemption: WebDataExemptionSchema,
  })
  .post('/legalEntities', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LegalentitiesModel.postLegalEntitiesHeaders,
    body: 'LegalEntityInfoRequiredType',
    response: {
      200: 'LegalEntity',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Legal entities'],
      summary: 'Create a legal entity',
      description:
        'Creates a legal entity. \n\nThis resource contains information about the user that will be onboarded in your platform. Adyen uses this information to perform verification checks as required by payment industry regulations. Adyen informs you of the verification results through webhooks or API responses.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'post-legalEntities',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/legalEntities/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.getLegalEntitiesIdParams,
    response: {
      200: 'LegalEntity',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Legal entities'],
      summary: 'Get a legal entity',
      description:
        'Returns a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'get-legalEntities-id',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/legalEntities/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.patchLegalEntitiesIdParams,
    headers: LegalentitiesModel.patchLegalEntitiesIdHeaders,
    body: 'LegalEntityInfo',
    response: {
      200: 'LegalEntity',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Legal entities'],
      summary: 'Update a legal entity',
      description:
        'Updates a legal entity.\n\n >To change the legal entity type, include only the new `type` in your request.\n\nIf you need to update information for the legal entity, make a separate request. To update the `entityAssociations` array, you need to replace the entire array.For example, if the array has 3 entries and you want to remove 1 entry, you need to PATCH the resource with the remaining 2 entries.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'patch-legalEntities-id',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get(
    '/legalEntities/:id/acceptedTermsOfServiceDocument/:termsofserviceacceptancereference',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        LegalentitiesModel.getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceParams,
      query:
        LegalentitiesModel.getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereferenceQuery,
      response: {
        200: 'GetAcceptedTermsOfServiceDocumentResponse',
        400: 'ServiceError',
        401: 'ServiceError',
        403: 'ServiceError',
        422: 'ServiceError',
        500: 'ServiceError',
      },
      detail: {
        tags: ['Terms of Service'],
        summary: 'Get accepted Terms of Service document',
        description:
          'Returns the accepted Terms of Service document for a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
        operationId:
          'get-legalEntities-id-acceptedTermsOfServiceDocument-termsofserviceacceptancereference',
        security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
      },
    },
  )
  .get('/legalEntities/:id/businessLines', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.getLegalEntitiesIdBusinessLinesParams,
    response: {
      200: 'BusinessLines',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Legal entities'],
      summary: 'Get all business lines under a legal entity',
      description:
        'Returns the business lines owned by a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'get-legalEntities-id-businessLines',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/legalEntities/:id/checkTaxElectronicDeliveryConsent', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.postLegalEntitiesIdCheckTaxElectronicDeliveryConsentParams,
    response: {
      200: 'CheckTaxElectronicDeliveryConsentResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Tax eDelivery consent'],
      summary: 'Check the status of consent for electronic delivery of tax forms',
      description:
        'Returns the consent status for electronic delivery of tax forms.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'post-legalEntities-id-checkTaxElectronicDeliveryConsent',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/legalEntities/:id/checkVerificationErrors', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.postLegalEntitiesIdCheckVerificationErrorsParams,
    response: {
      200: 'VerificationErrors',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Legal entities'],
      summary: "Check a legal entity's verification errors",
      description:
        'Returns the verification errors for a legal entity and its supporting entities.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'post-legalEntities-id-checkVerificationErrors',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/legalEntities/:id/confirmDataReview', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.postLegalEntitiesIdConfirmDataReviewParams,
    response: {
      200: 'DataReviewConfirmationResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Legal entities'],
      summary: 'Confirm data review',
      description:
        'Confirms that your user has reviewed the data for the legal entity specified in the path. Call this endpoint to inform Adyen that your user reviewed and verified that the data is up-to-date. The endpoint returns the timestamp of when Adyen received the request.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'post-legalEntities-id-confirmDataReview',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/legalEntities/:id/onboardingLinks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.postLegalEntitiesIdOnboardingLinksParams,
    body: 'OnboardingLinkInfo',
    response: {
      200: 'OnboardingLink',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Hosted Onboarding'],
      summary: 'Get a link to an Adyen-hosted onboarding page',
      description:
        'Returns a link to an Adyen-hosted onboarding page where you need to redirect your user.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'post-legalEntities-id-onboardingLinks',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/legalEntities/:id/pciQuestionnaires', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.getLegalEntitiesIdPciQuestionnairesParams,
    response: {
      200: 'GetPciQuestionnaireInfosResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['PCI questionnaires'],
      summary: 'Get PCI questionnaire details',
      description:
        'Get a list of signed PCI questionnaires.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'get-legalEntities-id-pciQuestionnaires',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/legalEntities/:id/pciQuestionnaires/generatePciTemplates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.postLegalEntitiesIdPciQuestionnairesGeneratePciTemplatesParams,
    body: 'GeneratePciDescriptionRequest',
    response: {
      200: 'GeneratePciDescriptionResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['PCI questionnaires'],
      summary: 'Generate PCI questionnaire',
      description:
        "Generates the required PCI questionnaires based on the user's [salesChannel](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__reqParam_salesChannels).\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n",
      operationId: 'post-legalEntities-id-pciQuestionnaires-generatePciTemplates',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/legalEntities/:id/pciQuestionnaires/signPciTemplates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.postLegalEntitiesIdPciQuestionnairesSignPciTemplatesParams,
    body: 'PciSigningRequest',
    response: {
      200: 'PciSigningResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['PCI questionnaires'],
      summary: 'Sign PCI questionnaire',
      description:
        'Signs the required PCI questionnaire.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'post-legalEntities-id-pciQuestionnaires-signPciTemplates',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/legalEntities/:id/pciQuestionnaires/signingRequired', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.postLegalEntitiesIdPciQuestionnairesSigningRequiredParams,
    body: 'CalculatePciStatusRequest',
    response: {
      200: 'CalculatePciStatusResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['PCI questionnaires'],
      summary: 'Calculate PCI status of a legal entity',
      description:
        'Calculate PCI status of a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'post-legalEntities-id-pciQuestionnaires-signingRequired',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/legalEntities/:id/pciQuestionnaires/:pciid', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.getLegalEntitiesIdPciQuestionnairesPciidParams,
    response: {
      200: 'GetPciQuestionnaireResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['PCI questionnaires'],
      summary: 'Get PCI questionnaire',
      description:
        'Returns the signed PCI questionnaire.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'get-legalEntities-id-pciQuestionnaires-pciid',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/legalEntities/:id/setTaxElectronicDeliveryConsent', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.postLegalEntitiesIdSetTaxElectronicDeliveryConsentParams,
    body: 'SetTaxElectronicDeliveryConsentRequest',
    response: {
      200: t.Void(),
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Tax eDelivery consent'],
      summary: 'Set the consent status for electronic delivery of tax forms',
      description:
        'Set the consent status for electronic delivery of tax forms.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'post-legalEntities-id-setTaxElectronicDeliveryConsent',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/legalEntities/:id/termsOfService', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.postLegalEntitiesIdTermsOfServiceParams,
    body: 'GetTermsOfServiceDocumentRequest',
    response: {
      200: 'GetTermsOfServiceDocumentResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Terms of Service'],
      summary: 'Get Terms of Service document',
      description:
        'Returns the Terms of Service document for a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'post-legalEntities-id-termsOfService',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/legalEntities/:id/termsOfService/:termsofservicedocumentid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.patchLegalEntitiesIdTermsOfServiceTermsofservicedocumentidParams,
    body: 'AcceptTermsOfServiceRequest',
    response: {
      200: 'AcceptTermsOfServiceResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Terms of Service'],
      summary: 'Accept Terms of Service',
      description:
        'Accepts Terms of Service.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'patch-legalEntities-id-termsOfService-termsofservicedocumentid',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/legalEntities/:id/termsOfServiceAcceptanceInfos', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.getLegalEntitiesIdTermsOfServiceAcceptanceInfosParams,
    response: {
      200: 'GetTermsOfServiceAcceptanceInfosResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Terms of Service'],
      summary: 'Get Terms of Service information for a legal entity',
      description:
        'Returns Terms of Service information for a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'get-legalEntities-id-termsOfServiceAcceptanceInfos',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/legalEntities/:id/termsOfServiceStatus', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.getLegalEntitiesIdTermsOfServiceStatusParams,
    response: {
      200: 'CalculateTermsOfServiceStatusResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Terms of Service'],
      summary: 'Get Terms of Service status',
      description:
        'Returns the required types of Terms of Service that need to be accepted by a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      operationId: 'get-legalEntities-id-termsOfServiceStatus',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/legalEntities/:id/requestPeriodicReview', ({ params }) => { throw new Error('Not implemented') }, {
    params: LegalentitiesModel.postLegalEntitiesIdRequestPeriodicReviewParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Legal entities'],
      summary: 'Request periodic data review.',
      description:
        'Requests a periodic data review for the legal entity of the user specified in the path.',
      operationId: 'post-legalEntities-id-requestPeriodicReview',
    },
  })
