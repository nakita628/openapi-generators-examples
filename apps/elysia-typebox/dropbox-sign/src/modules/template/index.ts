import { Elysia, t } from 'elysia'
import {
  ErrorResponseSchema,
  ErrorResponseErrorSchema,
  FileResponseSchema,
  FileResponseDataUriSchema,
  ListInfoResponseSchema,
  SignatureRequestResponseAttachmentSchema,
  SubAttachmentSchema,
  SubEditorOptionsSchema,
  SubFieldOptionsSchema,
  SubFormFieldGroupSchema,
  SubFormFieldRuleSchema,
  SubFormFieldRuleActionSchema,
  SubFormFieldRuleTriggerSchema,
  SubFormFieldsPerDocumentBaseSchema,
  SubMergeFieldSchema,
  SubTemplateRoleSchema,
  TemplateAddUserRequestSchema,
  TemplateCreateEmbeddedDraftRequestSchema,
  TemplateCreateEmbeddedDraftResponseSchema,
  TemplateCreateEmbeddedDraftResponseTemplateSchema,
  TemplateCreateRequestSchema,
  TemplateCreateResponseSchema,
  TemplateCreateResponseTemplateSchema,
  TemplateGetResponseSchema,
  TemplateListResponseSchema,
  TemplateRemoveUserRequestSchema,
  TemplateResponseSchema,
  TemplateResponseAccountSchema,
  TemplateResponseAccountQuotaSchema,
  TemplateResponseCCRoleSchema,
  TemplateResponseDocumentSchema,
  TemplateResponseDocumentCustomFieldBaseSchema,
  TemplateResponseDocumentFieldGroupSchema,
  TemplateResponseDocumentFieldGroupRuleSchema,
  TemplateResponseDocumentFormFieldBaseSchema,
  TemplateResponseDocumentStaticFieldBaseSchema,
  TemplateResponseSignerRoleSchema,
  TemplateUpdateFilesRequestSchema,
  TemplateUpdateFilesResponseSchema,
  TemplateUpdateFilesResponseTemplateSchema,
  WarningResponseSchema,
} from '../../components/schemas'
import { TemplateModel } from './model'

export const template = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseError: ErrorResponseErrorSchema,
    FileResponse: FileResponseSchema,
    FileResponseDataUri: FileResponseDataUriSchema,
    ListInfoResponse: ListInfoResponseSchema,
    SignatureRequestResponseAttachment: SignatureRequestResponseAttachmentSchema,
    SubAttachment: SubAttachmentSchema,
    SubEditorOptions: SubEditorOptionsSchema,
    SubFieldOptions: SubFieldOptionsSchema,
    SubFormFieldGroup: SubFormFieldGroupSchema,
    SubFormFieldRule: SubFormFieldRuleSchema,
    SubFormFieldRuleAction: SubFormFieldRuleActionSchema,
    SubFormFieldRuleTrigger: SubFormFieldRuleTriggerSchema,
    SubFormFieldsPerDocumentBase: SubFormFieldsPerDocumentBaseSchema,
    SubMergeField: SubMergeFieldSchema,
    SubTemplateRole: SubTemplateRoleSchema,
    TemplateAddUserRequest: TemplateAddUserRequestSchema,
    TemplateCreateEmbeddedDraftRequest: TemplateCreateEmbeddedDraftRequestSchema,
    TemplateCreateEmbeddedDraftResponse: TemplateCreateEmbeddedDraftResponseSchema,
    TemplateCreateEmbeddedDraftResponseTemplate: TemplateCreateEmbeddedDraftResponseTemplateSchema,
    TemplateCreateRequest: TemplateCreateRequestSchema,
    TemplateCreateResponse: TemplateCreateResponseSchema,
    TemplateCreateResponseTemplate: TemplateCreateResponseTemplateSchema,
    TemplateGetResponse: TemplateGetResponseSchema,
    TemplateListResponse: TemplateListResponseSchema,
    TemplateRemoveUserRequest: TemplateRemoveUserRequestSchema,
    TemplateResponse: TemplateResponseSchema,
    TemplateResponseAccount: TemplateResponseAccountSchema,
    TemplateResponseAccountQuota: TemplateResponseAccountQuotaSchema,
    TemplateResponseCCRole: TemplateResponseCCRoleSchema,
    TemplateResponseDocument: TemplateResponseDocumentSchema,
    TemplateResponseDocumentCustomFieldBase: TemplateResponseDocumentCustomFieldBaseSchema,
    TemplateResponseDocumentFieldGroup: TemplateResponseDocumentFieldGroupSchema,
    TemplateResponseDocumentFieldGroupRule: TemplateResponseDocumentFieldGroupRuleSchema,
    TemplateResponseDocumentFormFieldBase: TemplateResponseDocumentFormFieldBaseSchema,
    TemplateResponseDocumentStaticFieldBase: TemplateResponseDocumentStaticFieldBaseSchema,
    TemplateResponseSignerRole: TemplateResponseSignerRoleSchema,
    TemplateUpdateFilesRequest: TemplateUpdateFilesRequestSchema,
    TemplateUpdateFilesResponse: TemplateUpdateFilesResponseSchema,
    TemplateUpdateFilesResponseTemplate: TemplateUpdateFilesResponseTemplateSchema,
    WarningResponse: WarningResponseSchema,
  })
  .post('/template/add_user/:template_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplateModel.templateAddUserParams,
    body: 'TemplateAddUserRequest',
    response: { 200: 'TemplateGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Template'],
      summary: 'Add User to Template',
      description:
        'Gives the specified Account access to the specified Template. The specified Account must be a part of your Team.',
      operationId: 'templateAddUser',
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    },
  })
  .post('/template/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TemplateCreateRequest',
    response: { 200: 'TemplateCreateResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Template'],
      summary: 'Create Template',
      description:
        'Creates a template that can be used in future signature requests.\n\nIf `client_id` is provided, the template will be created as an embedded template. Embedded templates can be used for embedded signature requests and can be edited later by generating a new `edit_url` with [/embedded/edit_url/{template_id}](/api/reference/operation/embeddedEditUrl/).\n\nTemplate creation may complete asynchronously after the initial request is accepted. It is recommended that a callback be implemented to listen for the callback event. A `template_created` event indicates the template is ready to use, while a `template_error` event indicates there was a problem while creating the template. If a callback handler has been configured and the event has not been received within 60 minutes of making the call, check the status of the request in the API dashboard and retry the request if necessary.',
      operationId: 'templateCreate',
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    },
  })
  .post('/template/create_embedded_draft', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TemplateCreateEmbeddedDraftRequest',
    response: { 200: 'TemplateCreateEmbeddedDraftResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Template'],
      summary: 'Create Embedded Template Draft',
      description:
        "The first step in an embedded template workflow. Creates a draft template that can then be further set up in the template 'edit' stage.",
      operationId: 'templateCreateEmbeddedDraft',
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    },
  })
  .post('/template/delete/:template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplateModel.templateDeleteParams,
    response: { 200: t.Void(), '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Template'],
      summary: 'Delete Template',
      description: 'Completely deletes the template specified from the account.',
      operationId: 'templateDelete',
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    },
  })
  .get('/template/files/:template_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TemplateModel.templateFilesParams,
    query: TemplateModel.templateFilesQuery,
    response: { 200: t.Void(), '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Template'],
      summary: 'Get Template Files',
      description:
        'Obtain a copy of the current documents specified by the `template_id` parameter. Returns a PDF or ZIP file.\n\nIf the files are currently being prepared, a status code of `409` will be returned instead. In this case please wait for the `template_created` callback event.',
      operationId: 'templateFiles',
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    },
  })
  .get('/template/files_as_data_uri/:template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplateModel.templateFilesAsDataUriParams,
    response: { 200: 'FileResponseDataUri', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Template'],
      summary: 'Get Template Files as Data Uri',
      description:
        'Obtain a copy of the current documents specified by the `template_id` parameter. Returns a JSON object with a `data_uri` representing the base64 encoded file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead. In this case please wait for the `template_created` callback event.',
      operationId: 'templateFilesAsDataUri',
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    },
  })
  .get('/template/files_as_file_url/:template_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TemplateModel.templateFilesAsFileUrlParams,
    query: TemplateModel.templateFilesAsFileUrlQuery,
    response: { 200: 'FileResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Template'],
      summary: 'Get Template Files as File Url',
      description:
        'Obtain a copy of the current documents specified by the `template_id` parameter. Returns a JSON object with a url to the file (PDFs only).\n\nIf the files are currently being prepared, a status code of `409` will be returned instead. In this case please wait for the `template_created` callback event.',
      operationId: 'templateFilesAsFileUrl',
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    },
  })
  .get('/template/:template_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplateModel.templateGetParams,
    response: { 200: 'TemplateGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Template'],
      summary: 'Get Template',
      description: 'Returns the Template specified by the `template_id` parameter.',
      operationId: 'templateGet',
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    },
  })
  .get('/template/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: TemplateModel.templateListQuery,
    response: { 200: 'TemplateListResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Template'],
      summary: 'List Templates',
      description:
        'Returns a list of the Templates that are accessible by you.\n\nTake a look at our [search guide](/api/reference/search/) to learn more about querying templates.',
      operationId: 'templateList',
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    },
  })
  .post('/template/remove_user/:template_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplateModel.templateRemoveUserParams,
    body: 'TemplateRemoveUserRequest',
    response: { 200: 'TemplateGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Template'],
      summary: 'Remove User from Template',
      description: "Removes the specified Account's access to the specified Template.",
      operationId: 'templateRemoveUser',
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    },
  })
  .post('/template/update_files/:template_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplateModel.templateUpdateFilesParams,
    body: 'TemplateUpdateFilesRequest',
    response: { 200: 'TemplateUpdateFilesResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Template'],
      summary: 'Update Template Files',
      description:
        'Overlays a new file with the overlay of an existing template. The new file(s) must:\n\n1. have the same or higher page count\n2. the same orientation as the file(s) being replaced.\n\nThis will not overwrite or in any way affect the existing template. Both the existing template and new template will be available for use after executing this endpoint. Also note that this will decrement your template quota.\n\nOverlaying new files is asynchronous and a successful call to this endpoint will return 200 OK response if the request passes initial validation checks.\n\nIt is recommended that a callback be implemented to listen for the callback event. A `template_created` event will be sent when the files are updated or a `template_error` event will be sent if there was a problem while updating the files. If a callback handler has been configured and the event has not been received within 60 minutes of making the call, check the status of the request in the API dashboard and retry the request if necessary.\n\nIf the page orientation or page count is different from the original template document, we will notify you with a `template_error` [callback event](https://app.hellosign.com/api/eventsAndCallbacksWalkthrough).',
      operationId: 'templateUpdateFiles',
      security: [{ api_key: [] }, { oauth2: ['template_access'] }],
    },
  })
