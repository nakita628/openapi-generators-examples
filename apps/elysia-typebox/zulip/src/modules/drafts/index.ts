import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  DraftSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { DraftsModel } from './model'

export const drafts = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    Draft: DraftSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .get('/drafts', () => { throw new Error('Not implemented') }, {
    response: { 200: DraftsModel.getDraftsResponse200 },
    detail: {
      tags: ['drafts'],
      summary: 'Get drafts',
      description: 'Fetch all drafts for the current user.\n',
      operationId: 'get-drafts',
    },
  })
  .post('/drafts', ({ body }) => { throw new Error('Not implemented') }, {
    body: DraftsModel.createDraftsBody,
    response: {
      200: DraftsModel.createDraftsResponse200,
      400: DraftsModel.createDraftsResponse400,
    },
    detail: {
      tags: ['drafts'],
      summary: 'Create drafts',
      description:
        'Create one or more drafts on the server. These drafts will be automatically\nsynchronized to other clients via `drafts` events.\n',
      operationId: 'create-drafts',
    },
  })
  .delete('/drafts/:draft_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DraftsModel.deleteDraftParams,
    response: { 200: 'JsonSuccess', 404: DraftsModel.deleteDraftResponse404 },
    detail: {
      tags: ['drafts'],
      summary: 'Delete a draft',
      description:
        'Delete a single draft from the server. The deletion will be automatically\nsynchronized to other clients via a `drafts` event.\n',
      operationId: 'delete-draft',
    },
  })
  .patch('/drafts/:draft_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DraftsModel.editDraftParams,
    body: DraftsModel.editDraftBody,
    response: { 200: 'JsonSuccess', 404: DraftsModel.editDraftResponse404 },
    detail: {
      tags: ['drafts'],
      summary: 'Edit a draft',
      description:
        'Edit a draft on the server. The edit will be automatically\nsynchronized to other clients via `drafts` events.\n',
      operationId: 'edit-draft',
    },
  })
