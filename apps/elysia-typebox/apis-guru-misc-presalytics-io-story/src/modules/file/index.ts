import { Elysia, t } from 'elysia'
import {
  BaseModelSchema,
  FileUploadSchema,
  OoxmlDocumentSchema,
  PermissionTypeSchema,
  ProblemDetailSchema,
  StorySchema,
  StoryCollaboratorSchema,
  StoryOutlineHistorySchema,
} from '../../components/schemas'
import { FileModel } from './model'

export const file = new Elysia()
  .model({
    BaseModel: BaseModelSchema,
    FileUpload: FileUploadSchema,
    OoxmlDocument: OoxmlDocumentSchema,
    PermissionType: PermissionTypeSchema,
    ProblemDetail: ProblemDetailSchema,
    Story: StorySchema,
    StoryCollaborator: StoryCollaboratorSchema,
    StoryOutlineHistory: StoryOutlineHistorySchema,
  })
  .post('/file', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FileModel.story_post_fileQuery,
    body: FileModel.story_post_fileBody,
    response: { 200: 'Story', 415: 'ProblemDetail', 422: 'ProblemDetail' },
    detail: {
      tags: ['Story'],
      summary: 'Story: Upload a File',
      description: 'Upload new story to presalytics api via an Open Office Xml file',
      operationId: 'story_post_file',
    },
  })
  .post('/file/json', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FileModel.story_post_file_jsonQuery,
    body: 'FileUpload',
    response: { 200: 'Story', 415: 'ProblemDetail', 422: 'ProblemDetail' },
    detail: {
      tags: ['Story'],
      summary: 'Story: Upload a File (base64)',
      description: 'Upload new story to presalytics api via an Open Office Xml file',
      operationId: 'story_post_file_json',
    },
  })
  .post('/:id/file', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: FileModel.story_id_file_postParams,
    query: FileModel.story_id_file_postQuery,
    body: FileModel.story_id_file_postBody,
    response: { 200: 'Story', 415: 'ProblemDetail', 422: 'ProblemDetail' },
    detail: {
      tags: ['Story'],
      summary: 'Story: Upload a File To Existing Story',
      description: 'Upload a file to an existing story',
      operationId: 'story_id_file_post',
    },
  })
  .get('/:id/file/:ooxml_automation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FileModel.story_id_file_ooxmlautomationid_getParams,
    response: { 200: t.Void(), 400: 'ProblemDetail', 401: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Story'],
      summary: 'Story: Download Updated File',
      description: 'Redtreives updated story as open office xml file (e.g., .pptx, .docx, .xlsx)',
      operationId: 'story_id_file_ooxmlautomationid_get',
    },
  })
  .delete('/:id/file/:ooxml_automation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FileModel.story_id_file_ooxmlautomationid_deleteParams,
    response: { 204: t.Void(), 400: 'ProblemDetail', 401: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Story'],
      summary: 'Story: Delete Subdocument',
      description: 'Deletes a subdcoument of this story (e.g., .pptx, .docx, .xlsx)',
      operationId: 'story_id_file_ooxmlautomationid_delete',
    },
  })
