import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  ClientErrorSchema,
  ClientErrorResponseSchema,
  CountrySchema,
  CurrencySchema,
  DocumentSchema,
  DocumentBankAccountSchema,
  DocumentInsertSchema,
  DocumentInsertTypeSchema,
  DocumentItemSchema,
  DocumentItemDataSchema,
  DocumentLanguageSchema,
  DocumentListSchema,
  DocumentNotificationStatusSchema,
  DocumentOrganizationSchema,
  DocumentProductDataSchema,
  DocumentPublicUrlSchema,
  DocumentSettingsSchema,
  DocumentSummarySchema,
  DocumentTypeSchema,
  DocumentVatRateSummarySchema,
  OnlinePaymentSchema,
  OnlineSzamlaStatusSchema,
  OnlineSzamlaStatusMessageSchema,
  PartnerSchema,
  PartnerUpsertSchema,
  PaymentHistorySchema,
  PaymentMethodSchema,
  PaymentStatusSchema,
  RoundSchema,
  SendDocumentSchema,
  ServerErrorSchema,
  ServerErrorResponseSchema,
  UnitPriceTypeSchema,
  ValidationErrorSchema,
  ValidationErrorResponseSchema,
  VatSchema,
} from '../../components/schemas'
import { DocumentsModel } from './model'

export const documents = new Elysia()
  .model({
    Address: AddressSchema,
    ClientError: ClientErrorSchema,
    ClientErrorResponse: ClientErrorResponseSchema,
    Country: CountrySchema,
    Currency: CurrencySchema,
    Document: DocumentSchema,
    DocumentBankAccount: DocumentBankAccountSchema,
    DocumentInsert: DocumentInsertSchema,
    DocumentInsertType: DocumentInsertTypeSchema,
    DocumentItem: DocumentItemSchema,
    DocumentItemData: DocumentItemDataSchema,
    DocumentLanguage: DocumentLanguageSchema,
    DocumentList: DocumentListSchema,
    DocumentNotificationStatus: DocumentNotificationStatusSchema,
    DocumentOrganization: DocumentOrganizationSchema,
    DocumentProductData: DocumentProductDataSchema,
    DocumentPublicUrl: DocumentPublicUrlSchema,
    DocumentSettings: DocumentSettingsSchema,
    DocumentSummary: DocumentSummarySchema,
    DocumentType: DocumentTypeSchema,
    DocumentVatRateSummary: DocumentVatRateSummarySchema,
    OnlinePayment: OnlinePaymentSchema,
    OnlineSzamlaStatus: OnlineSzamlaStatusSchema,
    OnlineSzamlaStatusMessage: OnlineSzamlaStatusMessageSchema,
    Partner: PartnerSchema,
    PartnerUpsert: PartnerUpsertSchema,
    PaymentHistory: PaymentHistorySchema,
    PaymentMethod: PaymentMethodSchema,
    PaymentStatus: PaymentStatusSchema,
    Round: RoundSchema,
    SendDocument: SendDocumentSchema,
    ServerError: ServerErrorSchema,
    ServerErrorResponse: ServerErrorResponseSchema,
    UnitPriceType: UnitPriceTypeSchema,
    ValidationError: ValidationErrorSchema,
    ValidationErrorResponse: ValidationErrorResponseSchema,
    Vat: VatSchema,
  })
  .get('/documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: DocumentsModel.ListDocumentQuery,
    response: {
      200: 'DocumentList',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Document'],
      summary: 'List all documents',
      description:
        'Returns a list of your documents. The documents are returned sorted by creation date, with the most recent documents appearing first.',
      operationId: 'ListDocument',
    },
  })
  .post('/documents', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DocumentInsert',
    response: {
      201: 'Document',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Document'],
      summary: 'Create a document',
      description: 'Create a new document. Returns a document object if the create is succeded.',
      operationId: 'CreateDocument',
    },
  })
  .get('/documents/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.GetDocumentParams,
    response: {
      200: 'Document',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Document'],
      summary: 'Retrieve a document',
      description: 'Retrieves the details of an existing document.',
      operationId: 'GetDocument',
    },
  })
  .post('/documents/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.CancelDocumentParams,
    response: {
      200: 'Document',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Document'],
      summary: 'Cancel a document',
      description:
        'Cancel a document. Returns a cancellation document object if the cancellation is succeded.',
      operationId: 'CancelDocument',
    },
  })
  .post('/documents/:id/create-from-proforma', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.CreateDocumentFromProformaParams,
    response: {
      201: 'Document',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Document'],
      summary: 'Create a document from proforma.',
      description:
        'Create a new document from proforma. Returns a document object if the create is succeded.',
      operationId: 'CreateDocumentFromProforma',
    },
  })
  .get('/documents/:id/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.DownloadDocumentParams,
    response: {
      200: t.Void(),
      202: 'ClientError',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Document'],
      summary: 'Download a document in PDF format.',
      description: 'Download a document. Returns a document in PDF format.',
      operationId: 'DownloadDocument',
    },
  })
  .get('/documents/:id/online-szamla', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.GetOnlineSzamlaStatusParams,
    response: {
      200: 'OnlineSzamlaStatus',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Document'],
      summary: 'Retrieve a document Online Számla status',
      description: 'Retrieves the details of an existing document status.',
      operationId: 'GetOnlineSzamlaStatus',
    },
  })
  .get('/documents/:id/payments', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.GetPaymentParams,
    response: {
      200: DocumentsModel.GetPaymentResponse200,
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Document'],
      summary: 'Retrieve a payment histroy',
      description: 'Retrieves the details of payment history an existing document.',
      operationId: 'GetPayment',
    },
  })
  .put('/documents/:id/payments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.UpdatePaymentParams,
    body: DocumentsModel.UpdatePaymentBody,
    response: {
      200: DocumentsModel.UpdatePaymentResponse200,
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Document'],
      summary: 'Update payment history',
      description:
        'Update payment history an existing document. Returns a payment history object if the update is succeded.',
      operationId: 'UpdatePayment',
    },
  })
  .delete('/documents/:id/payments', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.DeletePaymentParams,
    response: {
      200: DocumentsModel.DeletePaymentResponse200,
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Document'],
      summary: 'Delete all payment history on document',
      description: 'Delete all exist payment history on document.',
      operationId: 'DeletePayment',
    },
  })
  .get('/documents/:id/public-url', ({ params }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.GetPublicUrlParams,
    response: {
      200: 'DocumentPublicUrl',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Document'],
      summary: 'Retrieve a document download public url.',
      description: 'Retrieves public url to download an existing document.',
      operationId: 'GetPublicUrl',
    },
  })
  .post('/documents/:id/send', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DocumentsModel.SendDocumentParams,
    body: 'SendDocument',
    response: {
      200: 'SendDocument',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Document'],
      summary: 'Send invoice to given email adresses.',
      description: 'Returns a list of emails, where the invoice is sent.',
      operationId: 'SendDocument',
    },
  })
