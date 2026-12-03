import { Elysia } from 'elysia'
import {
  AddressSchema,
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotAllowedSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  BaseAppliedTaxSchema,
  CountryOrNullSchema,
  CreditNoteSchema,
  CreditNoteAppliedTaxObjectSchema,
  CreditNoteCreateInputSchema,
  CreditNoteErrorDetailsObjectSchema,
  CreditNoteEstimateInputSchema,
  CreditNoteEstimatedSchema,
  CreditNoteExtendedSchema,
  CreditNoteExtendedObjectSchema,
  CreditNoteItemObjectSchema,
  CreditNoteMetadataRequestSchema,
  CreditNoteMetadataResponseSchema,
  CreditNoteObjectSchema,
  CreditNoteUpdateInputSchema,
  CreditNotesPaginatedSchema,
  CurrencySchema,
  CurrencyOrNullSchema,
  CustomerBaseObjectSchema,
  CustomerBillingConfigurationSchema,
  CustomerBillingConfigurationObjectSchema,
  CustomerMetadataSchema,
  CustomerObjectSchema,
  FeeAmountDetailsSchema,
  FeeAppliedTaxObjectSchema,
  FeeObjectSchema,
  IntegrationCustomerSchema,
  MetadataInputSchema,
  MetadataObjectSchema,
  PaginationMetaSchema,
  PaymentTermObjectSchema,
  PresentationBreakdownsObjectSchema,
  PricingUnitDetailsObjectSchema,
  TimezoneSchema,
  TimezoneOrNullSchema,
} from '../../components/schemas'
import { CreditNotesModel } from './model'

export const creditNotes = new Elysia()
  .model({
    Address: AddressSchema,
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotAllowed: ApiErrorNotAllowedSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    BaseAppliedTax: BaseAppliedTaxSchema,
    CountryOrNull: CountryOrNullSchema,
    CreditNote: CreditNoteSchema,
    CreditNoteAppliedTaxObject: CreditNoteAppliedTaxObjectSchema,
    CreditNoteCreateInput: CreditNoteCreateInputSchema,
    CreditNoteErrorDetailsObject: CreditNoteErrorDetailsObjectSchema,
    CreditNoteEstimateInput: CreditNoteEstimateInputSchema,
    CreditNoteEstimated: CreditNoteEstimatedSchema,
    CreditNoteExtended: CreditNoteExtendedSchema,
    CreditNoteExtendedObject: CreditNoteExtendedObjectSchema,
    CreditNoteItemObject: CreditNoteItemObjectSchema,
    CreditNoteMetadataRequest: CreditNoteMetadataRequestSchema,
    CreditNoteMetadataResponse: CreditNoteMetadataResponseSchema,
    CreditNoteObject: CreditNoteObjectSchema,
    CreditNoteUpdateInput: CreditNoteUpdateInputSchema,
    CreditNotesPaginated: CreditNotesPaginatedSchema,
    Currency: CurrencySchema,
    CurrencyOrNull: CurrencyOrNullSchema,
    CustomerBaseObject: CustomerBaseObjectSchema,
    CustomerBillingConfiguration: CustomerBillingConfigurationSchema,
    CustomerBillingConfigurationObject: CustomerBillingConfigurationObjectSchema,
    CustomerMetadata: CustomerMetadataSchema,
    CustomerObject: CustomerObjectSchema,
    FeeAmountDetails: FeeAmountDetailsSchema,
    FeeAppliedTaxObject: FeeAppliedTaxObjectSchema,
    FeeObject: FeeObjectSchema,
    IntegrationCustomer: IntegrationCustomerSchema,
    MetadataInput: MetadataInputSchema,
    MetadataObject: MetadataObjectSchema,
    PaginationMeta: PaginationMetaSchema,
    PaymentTermObject: PaymentTermObjectSchema,
    PresentationBreakdownsObject: PresentationBreakdownsObjectSchema,
    PricingUnitDetailsObject: PricingUnitDetailsObjectSchema,
    Timezone: TimezoneSchema,
    TimezoneOrNull: TimezoneOrNullSchema,
  })
  .get('/credit_notes', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreditNotesModel.findAllCreditNotesQuery,
    response: {
      200: 'CreditNotesPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['credit_notes'],
      summary: 'List all credit notes',
      description: 'This endpoint lists all existing credit notes.',
      operationId: 'findAllCreditNotes',
    },
  })
  .post('/credit_notes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreditNoteCreateInput',
    response: {
      200: 'CreditNoteExtended',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['credit_notes'],
      summary: 'Create a credit note',
      description:
        'This endpoint creates a new credit note.\nThis is a premium feature.\nA credit note cannot be issued on an invoice in a `pending` or `failed` status. In that case the endpoint returns a `405` error with the `invalid_type_or_status` code.',
      operationId: 'createCreditNote',
    },
  })
  .get('/credit_notes/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CreditNotesModel.findCreditNoteParams,
    response: {
      200: 'CreditNoteExtended',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['credit_notes'],
      summary: 'Retrieve a credit note',
      description: 'This endpoint retrieves an existing credit note.',
      operationId: 'findCreditNote',
    },
  })
  .put('/credit_notes/:lago_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CreditNotesModel.updateCreditNoteParams,
    body: 'CreditNoteUpdateInput',
    response: {
      200: 'CreditNoteExtended',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['credit_notes'],
      summary: 'Update a credit note',
      description: 'This endpoint updates an existing credit note.',
      operationId: 'updateCreditNote',
    },
  })
  .post('/credit_notes/:lago_id/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: CreditNotesModel.downloadCreditNoteParams,
    response: {
      200: 'CreditNote',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['credit_notes'],
      summary: 'Download a credit note PDF',
      description:
        'This endpoint downloads the PDF of an existing credit note. Only `finalized` credit notes can be downloaded; any other credit note returns a `404` error.\nWhen the PDF has already been generated, the credit note object is returned and its `file_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the credit note object with its `file_url`.',
      operationId: 'downloadCreditNote',
    },
  })
  .post('/credit_notes/:lago_id/download_xml', ({ params }) => { throw new Error('Not implemented') }, {
    params: CreditNotesModel.downloadCreditNoteXmlParams,
    response: {
      200: 'CreditNote',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['credit_notes'],
      summary: 'Download a credit note XML',
      description:
        'This endpoint downloads the e-invoicing XML document of an existing credit note. Only `finalized` credit notes can be downloaded; any other credit note returns a `404` error.\nWhen the XML has already been generated, the credit note object is returned and its `xml_url` points to the document. When it has not been generated yet, the response is a `200` with an empty body and the generation starts in the background. Call the endpoint again to get the credit note object with its `xml_url`.',
      operationId: 'downloadCreditNoteXml',
    },
  })
  .post('/credit_notes/estimate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreditNoteEstimateInput',
    response: {
      200: 'CreditNoteEstimated',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['credit_notes'],
      summary: 'Estimate amounts for a new credit note',
      description:
        'This endpoint allows you to retrieve amounts for a new credit note creation.\nThis is a premium feature.\nAmounts cannot be estimated on an invoice in a `pending` or `failed` status. In that case the endpoint returns a `405` error with the `invalid_type_or_status` code.',
      operationId: 'estimateCreditNote',
    },
  })
  .put('/credit_notes/:lago_id/void', ({ params }) => { throw new Error('Not implemented') }, {
    params: CreditNotesModel.voidCreditNoteParams,
    response: {
      200: 'CreditNoteExtended',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
    },
    detail: {
      tags: ['credit_notes'],
      summary: 'Void available credit',
      description: 'This endpoint voids the available credit linked to a specific credit note.',
      operationId: 'voidCreditNote',
    },
  })
  .post('/credit_notes/:lago_id/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CreditNotesModel.replaceCreditNoteMetadataParams,
    body: 'CreditNoteMetadataRequest',
    response: {
      200: 'CreditNoteMetadataResponse',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['credit_notes'],
      summary: 'Replace credit note metadata',
      description:
        'This endpoint replaces all existing metadata on a credit note with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
      operationId: 'replaceCreditNoteMetadata',
    },
  })
  .delete('/credit_notes/:lago_id/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: CreditNotesModel.deleteAllCreditNoteMetadataParams,
    response: {
      200: 'CreditNoteMetadataResponse',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['credit_notes'],
      summary: 'Delete all credit note metadata',
      description: 'This endpoint removes all metadata from a credit note.',
      operationId: 'deleteAllCreditNoteMetadata',
    },
  })
  .patch('/credit_notes/:lago_id/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CreditNotesModel.mergeCreditNoteMetadataParams,
    body: 'CreditNoteMetadataRequest',
    response: {
      200: 'CreditNoteMetadataResponse',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['credit_notes'],
      summary: 'Merge credit note metadata',
      description:
        'This endpoint merges the provided metadata with existing metadata on the credit note.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
      operationId: 'mergeCreditNoteMetadata',
    },
  })
  .delete('/credit_notes/:lago_id/metadata/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: CreditNotesModel.deleteCreditNoteMetadataKeyParams,
    response: {
      200: 'CreditNoteMetadataResponse',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['credit_notes'],
      summary: 'Delete a metadata key',
      description: 'This endpoint removes a single metadata key from a credit note.',
      operationId: 'deleteCreditNoteMetadataKey',
    },
  })
