import { Elysia, t } from 'elysia'
import {
  BulkSendJobResponseSchema,
  BulkSendJobSendResponseSchema,
  ErrorResponseSchema,
  ErrorResponseErrorSchema,
  FileResponseSchema,
  FileResponseDataUriSchema,
  ListInfoResponseSchema,
  SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema,
  SignatureRequestBulkSendWithTemplateRequestSchema,
  SignatureRequestCreateEmbeddedRequestSchema,
  SignatureRequestCreateEmbeddedWithTemplateRequestSchema,
  SignatureRequestEditEmbeddedRequestSchema,
  SignatureRequestEditEmbeddedWithTemplateRequestSchema,
  SignatureRequestEditRequestSchema,
  SignatureRequestEditWithTemplateRequestSchema,
  SignatureRequestGetResponseSchema,
  SignatureRequestListResponseSchema,
  SignatureRequestRemindRequestSchema,
  SignatureRequestResponseSchema,
  SignatureRequestResponseAttachmentSchema,
  SignatureRequestResponseCustomFieldBaseSchema,
  SignatureRequestResponseDataBaseSchema,
  SignatureRequestResponseSignaturesSchema,
  SignatureRequestSendRequestSchema,
  SignatureRequestSendWithTemplateRequestSchema,
  SignatureRequestUpdateRequestSchema,
  SubAttachmentSchema,
  SubBulkSignerListSchema,
  SubBulkSignerListCustomFieldSchema,
  SubCCSchema,
  SubCustomFieldSchema,
  SubFieldOptionsSchema,
  SubFormFieldGroupSchema,
  SubFormFieldRuleSchema,
  SubFormFieldRuleActionSchema,
  SubFormFieldRuleTriggerSchema,
  SubFormFieldsPerDocumentBaseSchema,
  SubSignatureRequestGroupedSignersSchema,
  SubSignatureRequestSignerSchema,
  SubSignatureRequestTemplateSignerSchema,
  SubSigningOptionsSchema,
  WarningResponseSchema,
} from '../../components/schemas'
import { SignatureRequestModel } from './model'

export const signatureRequest = new Elysia()
  .model({
    BulkSendJobResponse: BulkSendJobResponseSchema,
    BulkSendJobSendResponse: BulkSendJobSendResponseSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseError: ErrorResponseErrorSchema,
    FileResponse: FileResponseSchema,
    FileResponseDataUri: FileResponseDataUriSchema,
    ListInfoResponse: ListInfoResponseSchema,
    SignatureRequestBulkCreateEmbeddedWithTemplateRequest:
      SignatureRequestBulkCreateEmbeddedWithTemplateRequestSchema,
    SignatureRequestBulkSendWithTemplateRequest: SignatureRequestBulkSendWithTemplateRequestSchema,
    SignatureRequestCreateEmbeddedRequest: SignatureRequestCreateEmbeddedRequestSchema,
    SignatureRequestCreateEmbeddedWithTemplateRequest:
      SignatureRequestCreateEmbeddedWithTemplateRequestSchema,
    SignatureRequestEditEmbeddedRequest: SignatureRequestEditEmbeddedRequestSchema,
    SignatureRequestEditEmbeddedWithTemplateRequest:
      SignatureRequestEditEmbeddedWithTemplateRequestSchema,
    SignatureRequestEditRequest: SignatureRequestEditRequestSchema,
    SignatureRequestEditWithTemplateRequest: SignatureRequestEditWithTemplateRequestSchema,
    SignatureRequestGetResponse: SignatureRequestGetResponseSchema,
    SignatureRequestListResponse: SignatureRequestListResponseSchema,
    SignatureRequestRemindRequest: SignatureRequestRemindRequestSchema,
    SignatureRequestResponse: SignatureRequestResponseSchema,
    SignatureRequestResponseAttachment: SignatureRequestResponseAttachmentSchema,
    SignatureRequestResponseCustomFieldBase: SignatureRequestResponseCustomFieldBaseSchema,
    SignatureRequestResponseDataBase: SignatureRequestResponseDataBaseSchema,
    SignatureRequestResponseSignatures: SignatureRequestResponseSignaturesSchema,
    SignatureRequestSendRequest: SignatureRequestSendRequestSchema,
    SignatureRequestSendWithTemplateRequest: SignatureRequestSendWithTemplateRequestSchema,
    SignatureRequestUpdateRequest: SignatureRequestUpdateRequestSchema,
    SubAttachment: SubAttachmentSchema,
    SubBulkSignerList: SubBulkSignerListSchema,
    SubBulkSignerListCustomField: SubBulkSignerListCustomFieldSchema,
    SubCC: SubCCSchema,
    SubCustomField: SubCustomFieldSchema,
    SubFieldOptions: SubFieldOptionsSchema,
    SubFormFieldGroup: SubFormFieldGroupSchema,
    SubFormFieldRule: SubFormFieldRuleSchema,
    SubFormFieldRuleAction: SubFormFieldRuleActionSchema,
    SubFormFieldRuleTrigger: SubFormFieldRuleTriggerSchema,
    SubFormFieldsPerDocumentBase: SubFormFieldsPerDocumentBaseSchema,
    SubSignatureRequestGroupedSigners: SubSignatureRequestGroupedSignersSchema,
    SubSignatureRequestSigner: SubSignatureRequestSignerSchema,
    SubSignatureRequestTemplateSigner: SubSignatureRequestTemplateSignerSchema,
    SubSigningOptions: SubSigningOptionsSchema,
    WarningResponse: WarningResponseSchema,
  })
  .post('/signature_request/bulk_create_embedded_with_template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignatureRequestBulkCreateEmbeddedWithTemplateRequest',
    response: { 200: 'BulkSendJobSendResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Embedded Bulk Send with Template',
      description:
        'Creates BulkSendJob which sends up to 250 SignatureRequests in bulk based off of the provided Template(s) specified with the `template_ids` parameter to be signed in an embedded iFrame. These embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.\n\n**NOTE:** Only available for Standard plan and higher.',
      operationId: 'signatureRequestBulkCreateEmbeddedWithTemplate',
      security: [{ api_key: [] }],
    },
  })
  .post('/signature_request/bulk_send_with_template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignatureRequestBulkSendWithTemplateRequest',
    response: { 200: 'BulkSendJobSendResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Bulk Send with Template',
      description:
        'Creates BulkSendJob which sends up to 250 SignatureRequests in bulk based off of the provided Template(s) specified with the `template_ids` parameter.\n\n**NOTE:** Only available for Standard plan and higher.',
      operationId: 'signatureRequestBulkSendWithTemplate',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
  .post('/signature_request/cancel/:signature_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SignatureRequestModel.signatureRequestCancelParams,
    response: { 200: t.Void(), '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Cancel Incomplete Signature Request',
      description:
        'Cancels an incomplete signature request. This action is **not reversible**.\n\nThe request will be canceled and signers will no longer be able to sign. If they try to access the signature request they will receive a HTTP 410 status code indicating that the resource has been deleted. Cancelation is asynchronous and a successful call to this endpoint will return an empty 200 OK response if the signature request is eligible to be canceled and has been successfully queued.\n\nThis 200 OK response does not indicate a successful cancelation of the signature request itself. The cancelation is confirmed via the `signature_request_canceled` event. It is recommended that a [callback handler](/api/reference/tag/Callbacks-and-Events) be implemented to listen for the `signature_request_canceled` event. This callback will be sent only when the cancelation has completed successfully. If a callback handler has been configured and the event has not been received within 60 minutes of making the call, check the status of the request in the [API Dashboard](https://app.hellosign.com/apidashboard) and retry the cancelation if necessary.\n\nTo be eligible for cancelation, a signature request must have been sent successfully, must not yet have been signed by all signers, and you must either be the sender or own the API app under which it was sent. A partially signed signature request can be canceled.\n\n**NOTE:** To remove your access to a completed signature request, use the endpoint: `POST /signature_request/remove/[:signature_request_id]`.',
      operationId: 'signatureRequestCancel',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
  .post('/signature_request/create_embedded', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignatureRequestCreateEmbeddedRequest',
    response: { 200: 'SignatureRequestGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Create Embedded Signature Request',
      description:
        'Creates a new SignatureRequest with the submitted documents to be signed in an embedded iFrame. If form_fields_per_document is not specified, a signature page will be affixed where all signers will be required to add their signature, signifying their agreement to all contained documents. Note that embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.',
      operationId: 'signatureRequestCreateEmbedded',
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    },
  })
  .post('/signature_request/create_embedded_with_template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignatureRequestCreateEmbeddedWithTemplateRequest',
    response: { 200: 'SignatureRequestGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Create Embedded Signature Request with Template',
      description:
        'Creates a new SignatureRequest based on the given Template(s) to be signed in an embedded iFrame. Note that embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.',
      operationId: 'signatureRequestCreateEmbeddedWithTemplate',
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    },
  })
  .put('/signature_request/edit/:signature_request_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SignatureRequestModel.signatureRequestEditParams,
    body: 'SignatureRequestEditRequest',
    response: { 200: 'SignatureRequestGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Edit Signature Request',
      description:
        'Edits and sends a SignatureRequest with the submitted documents. If `form_fields_per_document` is not specified, a signature page will be affixed where all signers will be required to add their signature, signifying their agreement to all contained documents.\n\n**NOTE:** Edit and resend *will* deduct your signature request quota.',
      operationId: 'signatureRequestEdit',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
  .put('/signature_request/edit_embedded/:signature_request_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SignatureRequestModel.signatureRequestEditEmbeddedParams,
    body: 'SignatureRequestEditEmbeddedRequest',
    response: { 200: 'SignatureRequestGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Edit Embedded Signature Request',
      description:
        'Edits a SignatureRequest with the submitted documents to be signed in an embedded iFrame. If form_fields_per_document is not specified, a signature page will be affixed where all signers will be required to add their signature, signifying their agreement to all contained documents. Note that embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.\n\n**NOTE:** Edit and resend *will* deduct your signature request quota.',
      operationId: 'signatureRequestEditEmbedded',
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    },
  })
  .put(
    '/signature_request/edit_embedded_with_template/:signature_request_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: SignatureRequestModel.signatureRequestEditEmbeddedWithTemplateParams,
      body: 'SignatureRequestEditEmbeddedWithTemplateRequest',
      response: { 200: 'SignatureRequestGetResponse', '4XX': 'ErrorResponse' },
      detail: {
        tags: ['Signature Request'],
        summary: 'Edit Embedded Signature Request with Template',
        description:
          'Edits a SignatureRequest based on the given Template(s) to be signed in an embedded iFrame. Note that embedded signature requests can only be signed in embedded iFrames whereas normal signature requests can only be signed on Dropbox Sign.\n\n**NOTE:** Edit and resend *will* deduct your signature request quota.',
        operationId: 'signatureRequestEditEmbeddedWithTemplate',
        security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
      },
    },
  )
  .put('/signature_request/edit_with_template/:signature_request_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SignatureRequestModel.signatureRequestEditWithTemplateParams,
    body: 'SignatureRequestEditWithTemplateRequest',
    response: { 200: 'SignatureRequestGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Edit Signature Request With Template',
      description:
        'Edits and sends a SignatureRequest based off of the Template(s) specified with the template_ids parameter.\n\n**NOTE:** Edit and resend *will* deduct your signature request quota.',
      operationId: 'signatureRequestEditWithTemplate',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
  .get('/signature_request/files/:signature_request_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SignatureRequestModel.signatureRequestFilesParams,
    query: SignatureRequestModel.signatureRequestFilesQuery,
    response: { 200: t.Void(), '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Download Files',
      description:
        'Obtain a copy of the current documents specified by the `signature_request_id` parameter. Returns a PDF or ZIP file.\n\nIf the files are currently being prepared, a status code of `409` will be returned instead.',
      operationId: 'signatureRequestFiles',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
  .get('/signature_request/files_as_data_uri/:signature_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SignatureRequestModel.signatureRequestFilesAsDataUriParams,
    response: { 200: 'FileResponseDataUri', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Download Files as Data Uri',
      description:
        'Obtain a copy of the current documents specified by the `signature_request_id` parameter. Returns a JSON object with a `data_uri` representing the base64 encoded file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead.',
      operationId: 'signatureRequestFilesAsDataUri',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
  .get('/signature_request/files_as_file_url/:signature_request_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SignatureRequestModel.signatureRequestFilesAsFileUrlParams,
    query: SignatureRequestModel.signatureRequestFilesAsFileUrlQuery,
    response: { 200: 'FileResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Download Files as File Url',
      description:
        'Obtain a copy of the current documents specified by the `signature_request_id` parameter. Returns a JSON object with a url to the file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead.',
      operationId: 'signatureRequestFilesAsFileUrl',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
  .get('/signature_request/:signature_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SignatureRequestModel.signatureRequestGetParams,
    response: { 200: 'SignatureRequestGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Get Signature Request',
      description:
        'Returns the status of the SignatureRequest specified by the `signature_request_id` parameter.',
      operationId: 'signatureRequestGet',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
  .get('/signature_request/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SignatureRequestModel.signatureRequestListQuery,
    response: { 200: 'SignatureRequestListResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'List Signature Requests',
      description:
        'Returns a list of SignatureRequests that you can access. This includes SignatureRequests you have sent as well as received, but not ones that you have been CCed on.\n\nTake a look at our [search guide](/api/reference/search/) to learn more about querying signature requests.',
      operationId: 'signatureRequestList',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
  .post('/signature_request/release_hold/:signature_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SignatureRequestModel.signatureRequestReleaseHoldParams,
    response: { 200: 'SignatureRequestGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Release On-Hold Signature Request',
      description:
        'Releases a held SignatureRequest that was claimed and prepared from an [UnclaimedDraft](/api/reference/tag/Unclaimed-Draft). The owner of the Draft must indicate at Draft creation that the SignatureRequest created from the Draft should be held. Releasing the SignatureRequest will send requests to all signers.',
      operationId: 'signatureRequestReleaseHold',
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    },
  })
  .post('/signature_request/remind/:signature_request_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SignatureRequestModel.signatureRequestRemindParams,
    body: 'SignatureRequestRemindRequest',
    response: { 200: 'SignatureRequestGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Send Request Reminder',
      description:
        'Sends an email to the signer reminding them to sign the signature request. You cannot send a reminder within 1 hour of the last reminder that was sent. This includes manual AND automatic reminders.\n\n**NOTE:** This action can **not** be used with embedded signature requests.',
      operationId: 'signatureRequestRemind',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
  .post('/signature_request/remove/:signature_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SignatureRequestModel.signatureRequestRemoveParams,
    response: { 200: t.Void(), '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Remove Signature Request Access',
      description:
        'Removes your access to a completed signature request. This action is **not reversible**.\n\nThe signature request must be fully executed by all parties (signed or declined to sign). Other parties will continue to maintain access to the completed signature request document(s).\n\nUnlike /signature_request/cancel, this endpoint is synchronous and your access will be immediately removed. Upon successful removal, this endpoint will return a 200 OK response.',
      operationId: 'signatureRequestRemove',
      security: [{ api_key: [] }],
    },
  })
  .post('/signature_request/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignatureRequestSendRequest',
    response: { 200: 'SignatureRequestGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Send Signature Request',
      description:
        'Creates and sends a new SignatureRequest with the submitted documents. If `form_fields_per_document` is not specified, a signature page will be affixed where all signers will be required to add their signature, signifying their agreement to all contained documents.',
      operationId: 'signatureRequestSend',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
  .post('/signature_request/send_with_template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignatureRequestSendWithTemplateRequest',
    response: { 200: 'SignatureRequestGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Send with Template',
      description:
        'Creates and sends a new SignatureRequest based off of the Template(s) specified with the `template_ids` parameter.',
      operationId: 'signatureRequestSendWithTemplate',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
  .post('/signature_request/update/:signature_request_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SignatureRequestModel.signatureRequestUpdateParams,
    body: 'SignatureRequestUpdateRequest',
    response: { 200: 'SignatureRequestGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Signature Request'],
      summary: 'Update Signature Request',
      description:
        'Updates the email address and/or the name for a given signer on a signature request. You can listen for the `signature_request_email_bounce` event on your app or account to detect bounced emails, and respond with this method.\n\nUpdating the email address of a signer will generate a new `signature_id` value.\n\n**NOTE:** This action cannot be performed on a signature request with an appended signature page.',
      operationId: 'signatureRequestUpdate',
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    },
  })
