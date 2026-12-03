import { Elysia } from 'elysia'
import {
  FolderTreeSchema,
  OCSMetaSchema,
  TemplateSchema,
  TemplateFieldSchema,
  TemplateFileSchema,
  TemplateFileCreatorSchema,
  TemplateFileCreatorWithTemplatesSchema,
} from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({
    FolderTree: FolderTreeSchema,
    OCSMeta: OCSMetaSchema,
    Template: TemplateSchema,
    TemplateField: TemplateFieldSchema,
    TemplateFile: TemplateFileSchema,
    TemplateFileCreator: TemplateFileCreatorSchema,
    TemplateFileCreatorWithTemplates: TemplateFileCreatorWithTemplatesSchema,
  })
  .get('/ocs/v2.php/apps/files/api/v1/directEditing', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.directEditingInfoHeaders,
    response: {
      200: OcsModel.directEditingInfoResponse200,
      401: OcsModel.directEditingInfoResponse401,
    },
    detail: {
      tags: ['direct_editing'],
      summary: 'Get the direct editing capabilities',
      operationId: 'direct_editing-info',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get(
    '/ocs/v2.php/apps/files/api/v1/directEditing/templates/:editorId/:creatorId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.directEditingTemplatesParams,
      headers: OcsModel.directEditingTemplatesHeaders,
      response: {
        200: OcsModel.directEditingTemplatesResponse200,
        401: OcsModel.directEditingTemplatesResponse401,
        500: OcsModel.directEditingTemplatesResponse500,
      },
      detail: {
        tags: ['direct_editing'],
        summary: 'Get the templates for direct editing',
        operationId: 'direct_editing-templates',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post('/ocs/v2.php/apps/files/api/v1/directEditing/open', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.directEditingOpenHeaders,
    body: OcsModel.directEditingOpenBody,
    response: {
      200: OcsModel.directEditingOpenResponse200,
      401: OcsModel.directEditingOpenResponse401,
      403: OcsModel.directEditingOpenResponse403,
      500: OcsModel.directEditingOpenResponse500,
    },
    detail: {
      tags: ['direct_editing'],
      summary: 'Open a file for direct editing',
      operationId: 'direct_editing-open',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/files/api/v1/directEditing/create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.directEditingCreateHeaders,
    body: OcsModel.directEditingCreateBody,
    response: {
      200: OcsModel.directEditingCreateResponse200,
      401: OcsModel.directEditingCreateResponse401,
      403: OcsModel.directEditingCreateResponse403,
      500: OcsModel.directEditingCreateResponse500,
    },
    detail: {
      tags: ['direct_editing'],
      summary: 'Create a file for direct editing',
      operationId: 'direct_editing-create',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/files/api/v1/templates', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.templateListHeaders,
    response: { 200: OcsModel.templateListResponse200, 401: OcsModel.templateListResponse401 },
    detail: {
      tags: ['template'],
      summary: 'List the available templates',
      operationId: 'template-list',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/files/api/v1/templates/fields/:fileId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.templateListTemplateFieldsParams,
    headers: OcsModel.templateListTemplateFieldsHeaders,
    response: {
      200: OcsModel.templateListTemplateFieldsResponse200,
      401: OcsModel.templateListTemplateFieldsResponse401,
    },
    detail: {
      tags: ['template'],
      summary: 'List the fields for the template specified by the given file ID',
      operationId: 'template-list-template-fields',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/files/api/v1/templates/create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.templateCreateHeaders,
    body: OcsModel.templateCreateBody,
    response: {
      200: OcsModel.templateCreateResponse200,
      401: OcsModel.templateCreateResponse401,
      403: OcsModel.templateCreateResponse403,
    },
    detail: {
      tags: ['template'],
      summary: 'Create a template',
      operationId: 'template-create',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/files/api/v1/templates/path', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.templatePathHeaders,
    body: OcsModel.templatePathBody,
    response: {
      200: OcsModel.templatePathResponse200,
      401: OcsModel.templatePathResponse401,
      403: OcsModel.templatePathResponse403,
    },
    detail: {
      tags: ['template'],
      summary: 'Initialize the template directory',
      operationId: 'template-path',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/files/api/v1/transferownership', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.transferOwnershipTransferHeaders,
    body: OcsModel.transferOwnershipTransferBody,
    response: {
      200: OcsModel.transferOwnershipTransferResponse200,
      400: OcsModel.transferOwnershipTransferResponse400,
      401: OcsModel.transferOwnershipTransferResponse401,
      403: OcsModel.transferOwnershipTransferResponse403,
    },
    detail: {
      tags: ['transfer_ownership'],
      summary: 'Transfer the ownership to another user',
      operationId: 'transfer_ownership-transfer',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/files/api/v1/transferownership/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.transferOwnershipAcceptParams,
    headers: OcsModel.transferOwnershipAcceptHeaders,
    response: {
      200: OcsModel.transferOwnershipAcceptResponse200,
      401: OcsModel.transferOwnershipAcceptResponse401,
      403: OcsModel.transferOwnershipAcceptResponse403,
      404: OcsModel.transferOwnershipAcceptResponse404,
    },
    detail: {
      tags: ['transfer_ownership'],
      summary: 'Accept an ownership transfer',
      operationId: 'transfer_ownership-accept',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/files/api/v1/transferownership/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.transferOwnershipRejectParams,
    headers: OcsModel.transferOwnershipRejectHeaders,
    response: {
      200: OcsModel.transferOwnershipRejectResponse200,
      401: OcsModel.transferOwnershipRejectResponse401,
      403: OcsModel.transferOwnershipRejectResponse403,
      404: OcsModel.transferOwnershipRejectResponse404,
    },
    detail: {
      tags: ['transfer_ownership'],
      summary: 'Reject an ownership transfer',
      operationId: 'transfer_ownership-reject',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/files/api/v1/openlocaleditor', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.openLocalEditorCreateHeaders,
    body: OcsModel.openLocalEditorCreateBody,
    response: {
      200: OcsModel.openLocalEditorCreateResponse200,
      401: OcsModel.openLocalEditorCreateResponse401,
      500: OcsModel.openLocalEditorCreateResponse500,
    },
    detail: {
      tags: ['open_local_editor'],
      summary: 'Create a local editor',
      operationId: 'open_local_editor-create',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/files/api/v1/openlocaleditor/:token', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.openLocalEditorValidateParams,
    headers: OcsModel.openLocalEditorValidateHeaders,
    body: OcsModel.openLocalEditorValidateBody,
    response: {
      200: OcsModel.openLocalEditorValidateResponse200,
      401: OcsModel.openLocalEditorValidateResponse401,
      404: OcsModel.openLocalEditorValidateResponse404,
    },
    detail: {
      tags: ['open_local_editor'],
      summary: 'Validate a local editor',
      operationId: 'open_local_editor-validate',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/files/api/v1/folder-tree', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.apiGetFolderTreeQuery,
    headers: OcsModel.apiGetFolderTreeHeaders,
    response: {
      200: 'FolderTree',
      400: OcsModel.apiGetFolderTreeResponse400,
      401: OcsModel.apiGetFolderTreeResponse401,
      404: OcsModel.apiGetFolderTreeResponse404,
    },
    detail: {
      tags: ['api'],
      summary: 'Returns the folder tree of the user',
      operationId: 'api-get-folder-tree',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/files/api/v1/convert', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.conversionApiConvertHeaders,
    body: OcsModel.conversionApiConvertBody,
    response: {
      201: OcsModel.conversionApiConvertResponse201,
      401: OcsModel.conversionApiConvertResponse401,
      404: OcsModel.conversionApiConvertResponse404,
    },
    detail: {
      tags: ['conversion_api'],
      summary: 'Converts a file from one MIME type to another',
      operationId: 'conversion_api-convert',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/files/api/v1/opened', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.openedOpenedHeaders,
    body: OcsModel.openedOpenedBody,
    response: {
      200: OcsModel.openedOpenedResponse200,
      401: OcsModel.openedOpenedResponse401,
      404: OcsModel.openedOpenedResponse404,
    },
    detail: {
      tags: ['opened'],
      summary: 'Report that the current user opened a file or folder',
      description:
        'Clients call this when the user actually opens a node, not when they read its content (sync, previews, downloads). Apps can listen to it to know what the user works with. It is for statistics only: clients send it when they choose to, so it must not be relied on for access or auditing.',
      operationId: 'opened-opened',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
