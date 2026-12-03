import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  ErrorResponseErrorSchema,
  SubAttachmentSchema,
  SubCCSchema,
  SubCustomFieldSchema,
  SubEditorOptionsSchema,
  SubFieldOptionsSchema,
  SubFormFieldGroupSchema,
  SubFormFieldRuleSchema,
  SubFormFieldRuleActionSchema,
  SubFormFieldRuleTriggerSchema,
  SubFormFieldsPerDocumentBaseSchema,
  SubSigningOptionsSchema,
  SubUnclaimedDraftSignerSchema,
  SubUnclaimedDraftTemplateSignerSchema,
  UnclaimedDraftCreateEmbeddedRequestSchema,
  UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema,
  UnclaimedDraftCreateRequestSchema,
  UnclaimedDraftCreateResponseSchema,
  UnclaimedDraftEditAndResendRequestSchema,
  UnclaimedDraftResponseSchema,
  WarningResponseSchema,
} from '../../components/schemas'
import { UnclaimedDraftModel } from './model'

export const unclaimedDraft = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseError: ErrorResponseErrorSchema,
    SubAttachment: SubAttachmentSchema,
    SubCC: SubCCSchema,
    SubCustomField: SubCustomFieldSchema,
    SubEditorOptions: SubEditorOptionsSchema,
    SubFieldOptions: SubFieldOptionsSchema,
    SubFormFieldGroup: SubFormFieldGroupSchema,
    SubFormFieldRule: SubFormFieldRuleSchema,
    SubFormFieldRuleAction: SubFormFieldRuleActionSchema,
    SubFormFieldRuleTrigger: SubFormFieldRuleTriggerSchema,
    SubFormFieldsPerDocumentBase: SubFormFieldsPerDocumentBaseSchema,
    SubSigningOptions: SubSigningOptionsSchema,
    SubUnclaimedDraftSigner: SubUnclaimedDraftSignerSchema,
    SubUnclaimedDraftTemplateSigner: SubUnclaimedDraftTemplateSignerSchema,
    UnclaimedDraftCreateEmbeddedRequest: UnclaimedDraftCreateEmbeddedRequestSchema,
    UnclaimedDraftCreateEmbeddedWithTemplateRequest:
      UnclaimedDraftCreateEmbeddedWithTemplateRequestSchema,
    UnclaimedDraftCreateRequest: UnclaimedDraftCreateRequestSchema,
    UnclaimedDraftCreateResponse: UnclaimedDraftCreateResponseSchema,
    UnclaimedDraftEditAndResendRequest: UnclaimedDraftEditAndResendRequestSchema,
    UnclaimedDraftResponse: UnclaimedDraftResponseSchema,
    WarningResponse: WarningResponseSchema,
  })
  .post('/unclaimed_draft/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UnclaimedDraftCreateRequest',
    response: { 200: 'UnclaimedDraftCreateResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Unclaimed Draft'],
      summary: 'Create Unclaimed Draft',
      description:
        'Creates a new Draft that can be claimed using the claim URL. The first authenticated user to access the URL will claim the Draft and will be shown either the "Sign and send" or the "Request signature" page with the Draft loaded. Subsequent access to the claim URL will result in a 404.',
      operationId: 'unclaimedDraftCreate',
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    },
  })
  .post('/unclaimed_draft/create_embedded', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UnclaimedDraftCreateEmbeddedRequest',
    response: { 200: 'UnclaimedDraftCreateResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Unclaimed Draft'],
      summary: 'Create Embedded Unclaimed Draft',
      description:
        'Creates a new Draft that can be claimed and used in an embedded iFrame. The first authenticated user to access the URL will claim the Draft and will be shown the "Request signature" page with the Draft loaded. Subsequent access to the claim URL will result in a `404`. For this embedded endpoint the `requester_email_address` parameter is required.\n\n**NOTE:** Embedded unclaimed drafts can only be accessed in embedded iFrames whereas normal drafts can be used and accessed on Dropbox Sign.',
      operationId: 'unclaimedDraftCreateEmbedded',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
  .post('/unclaimed_draft/create_embedded_with_template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UnclaimedDraftCreateEmbeddedWithTemplateRequest',
    response: { 200: 'UnclaimedDraftCreateResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Unclaimed Draft'],
      summary: 'Create Embedded Unclaimed Draft with Template',
      description:
        'Creates a new Draft with a previously saved template(s) that can be claimed and used in an embedded iFrame. The first authenticated user to access the URL will claim the Draft and will be shown the "Request signature" page with the Draft loaded. Subsequent access to the claim URL will result in a `404`. For this embedded endpoint the `requester_email_address` parameter is required.\n\n**NOTE:** Embedded unclaimed drafts can only be accessed in embedded iFrames whereas normal drafts can be used and accessed on Dropbox Sign.',
      operationId: 'unclaimedDraftCreateEmbeddedWithTemplate',
      security: [{ api_key: [] }, { oauth2: ['signature_request_access'] }],
    },
  })
  .post('/unclaimed_draft/edit_and_resend/:signature_request_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UnclaimedDraftModel.unclaimedDraftEditAndResendParams,
    body: 'UnclaimedDraftEditAndResendRequest',
    response: { 200: 'UnclaimedDraftCreateResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Unclaimed Draft'],
      summary: 'Edit and Resend Unclaimed Draft',
      description:
        "Creates a new signature request from an embedded request that can be edited prior to being sent to the recipients. Parameter `test_mode` can be edited prior to request. Signers can be edited in embedded editor. Requester's email address will remain unchanged if `requester_email_address` parameter is not set.\n\n**NOTE:** Embedded unclaimed drafts can only be accessed in embedded iFrames whereas normal drafts can be used and accessed on Dropbox Sign.",
      operationId: 'unclaimedDraftEditAndResend',
      security: [{ api_key: [] }, { oauth2: ['request_signature', 'signature_request_access'] }],
    },
  })
