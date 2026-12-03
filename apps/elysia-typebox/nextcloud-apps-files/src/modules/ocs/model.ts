import { t, type UnwrapSchema } from 'elysia'
import {
  OCSMetaSchema,
  TemplateFieldSchema,
  TemplateFileSchema,
  TemplateFileCreatorSchema,
  TemplateFileCreatorWithTemplatesSchema,
} from '../../components/schemas'

export const OcsModel = {
  directEditingInfoHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  directEditingInfoResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        editors: t.Record(
          t.String(),
          t.Object({
            id: t.String(),
            name: t.String(),
            mimetypes: t.Array(t.String()),
            optionalMimetypes: t.Array(t.String()),
            secure: t.Boolean(),
          }),
        ),
        creators: t.Record(
          t.String(),
          t.Object({
            id: t.String(),
            editor: t.String(),
            name: t.String(),
            extension: t.String(),
            templates: t.Boolean(),
            mimetypes: t.Array(t.String()),
          }),
        ),
      }),
    }),
  }),
  directEditingInfoResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  directEditingTemplatesParams: t.Object({
    editorId: t.String({ minLength: 1 }),
    creatorId: t.String({ minLength: 1 }),
  }),
  directEditingTemplatesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  directEditingTemplatesResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        templates: t.Record(
          t.String(),
          t.Object({
            id: t.String(),
            title: t.String(),
            preview: t.Union([t.String(), t.Null()]),
            extension: t.String(),
            mimetype: t.String(),
          }),
        ),
      }),
    }),
  }),
  directEditingTemplatesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  directEditingTemplatesResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  directEditingOpenHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  directEditingOpenBody: t.Object({
    path: t.String({ minLength: 1, description: 'Path of the file' }),
    editorId: t.Optional(
      t.Union([t.String({ description: 'ID of the editor', default: null }), t.Null()]),
    ),
    fileId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'ID of the file',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  }),
  directEditingOpenResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ url: t.String() }) }),
  }),
  directEditingOpenResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  directEditingOpenResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  directEditingOpenResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  directEditingCreateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  directEditingCreateBody: t.Object({
    path: t.String({ minLength: 1, description: 'Path of the file' }),
    editorId: t.String({ minLength: 1, description: 'ID of the editor' }),
    creatorId: t.String({ minLength: 1, description: 'ID of the creator' }),
    templateId: t.Optional(
      t.Union([t.String({ description: 'ID of the template', default: null }), t.Null()]),
    ),
  }),
  directEditingCreateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ url: t.String() }) }),
  }),
  directEditingCreateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  directEditingCreateResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  directEditingCreateResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  templateListHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  templateListResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(TemplateFileCreatorWithTemplatesSchema) }),
  }),
  templateListResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  templateListTemplateFieldsParams: t.Object({
    fileId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  templateListTemplateFieldsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  templateListTemplateFieldsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), TemplateFieldSchema) }),
  }),
  templateListTemplateFieldsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  templateCreateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  templateCreateBody: t.Object({
    filePath: t.String({ description: 'Path of the file' }),
    templatePath: t.Optional(t.String({ description: 'Name of the template', default: '' })),
    templateType: t.Optional(t.String({ description: 'Type of the template', default: 'user' })),
    templateFields: t.Optional(
      t.Array(TemplateFieldSchema, { description: 'Fields of the template', default: [] }),
    ),
  }),
  templateCreateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: TemplateFileSchema }),
  }),
  templateCreateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  templateCreateResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  templatePathHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  templatePathBody: t.Object({
    templatePath: t.Optional(
      t.String({ description: 'Path of the template directory', default: '' }),
    ),
    copySystemTemplates: t.Optional(
      t.Boolean({
        description: 'Whether to copy the system templates to the template directory',
        default: false,
      }),
    ),
  }),
  templatePathResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ template_path: t.String(), templates: t.Array(TemplateFileCreatorSchema) }),
    }),
  }),
  templatePathResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  templatePathResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  transferOwnershipTransferHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  transferOwnershipTransferBody: t.Object({
    recipient: t.String({ description: 'Username of the recipient' }),
    path: t.String({ description: 'Path of the file' }),
  }),
  transferOwnershipTransferResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  transferOwnershipTransferResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  transferOwnershipTransferResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  transferOwnershipTransferResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  transferOwnershipAcceptParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  transferOwnershipAcceptHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  transferOwnershipAcceptResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  transferOwnershipAcceptResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  transferOwnershipAcceptResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  transferOwnershipAcceptResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  transferOwnershipRejectParams: t.Object({
    id: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
  }),
  transferOwnershipRejectHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  transferOwnershipRejectResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  transferOwnershipRejectResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  transferOwnershipRejectResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  transferOwnershipRejectResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  openLocalEditorCreateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  openLocalEditorCreateBody: t.Object({
    path: t.String({ minLength: 1, description: 'Path of the file' }),
  }),
  openLocalEditorCreateResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        userId: t.Union([t.String(), t.Null()]),
        pathHash: t.String(),
        expirationTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        token: t.String(),
      }),
    }),
  }),
  openLocalEditorCreateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  openLocalEditorCreateResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  openLocalEditorValidateParams: t.Object({ token: t.String({ minLength: 1 }) }),
  openLocalEditorValidateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  openLocalEditorValidateBody: t.Object({
    path: t.String({ minLength: 1, description: 'Path of the file' }),
  }),
  openLocalEditorValidateResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        userId: t.String(),
        pathHash: t.String(),
        expirationTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        token: t.String(),
      }),
    }),
  }),
  openLocalEditorValidateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  openLocalEditorValidateResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiGetFolderTreeQuery: t.Object({
    path: t.Optional(t.String({ default: '/' })),
    depth: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    withParents: t.Optional(t.Boolean({ default: false })),
  }),
  apiGetFolderTreeHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiGetFolderTreeResponse400: t.Object({ message: t.String() }),
  apiGetFolderTreeResponse401: t.Object({ message: t.String() }),
  apiGetFolderTreeResponse404: t.Object({ message: t.String() }),
  conversionApiConvertHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  conversionApiConvertBody: t.Object({
    fileId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'ID of the file to be converted',
    }),
    targetMimeType: t.String({
      description: 'The MIME type to which you want to convert the file',
    }),
    destination: t.Optional(
      t.Union([
        t.String({
          description:
            'The target path of the converted file. Written to a temporary file if left empty',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  }),
  conversionApiConvertResponse201: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        path: t.String(),
        fileId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      }),
    }),
  }),
  conversionApiConvertResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  conversionApiConvertResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  openedOpenedHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  openedOpenedBody: t.Object({
    fileId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'ID of the opened file or folder',
    }),
  }),
  openedOpenedResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  openedOpenedResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  openedOpenedResponse404: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
