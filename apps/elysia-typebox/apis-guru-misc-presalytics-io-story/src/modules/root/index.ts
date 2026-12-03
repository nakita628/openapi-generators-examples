import { Elysia, t } from 'elysia'
import {
  BaseModelSchema,
  OoxmlDocumentSchema,
  OutlineSchema,
  PermissionTypeSchema,
  ProblemDetailSchema,
  StorySchema,
  StoryCollaboratorSchema,
  StoryOutlineHistorySchema,
} from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    BaseModel: BaseModelSchema,
    OoxmlDocument: OoxmlDocumentSchema,
    Outline: OutlineSchema,
    PermissionType: PermissionTypeSchema,
    ProblemDetail: ProblemDetailSchema,
    Story: StorySchema,
    StoryCollaborator: StoryCollaboratorSchema,
    StoryOutlineHistory: StoryOutlineHistorySchema,
  })
  .get('/', ({ query }) => { throw new Error('Not implemented') }, {
    query: RootModel.story_getQuery,
    response: {
      200: RootModel.story_getResponse200,
      400: 'ProblemDetail',
      401: 'ProblemDetail',
      404: 'ProblemDetail',
    },
    detail: {
      tags: ['Story'],
      summary: 'Story: Get List of User Stories',
      description:
        'Returns a list of stories for this user identifie via the access token presentated to the api',
      operationId: 'story_get',
    },
  })
  .post('/', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RootModel.story_postQuery,
    body: 'Outline',
    response: { 200: 'Story', 415: 'ProblemDetail', 422: 'ProblemDetail' },
    detail: {
      tags: ['Story'],
      summary: 'Story: Upload',
      description: 'Upload new story to presalytics api',
      operationId: 'story_post',
    },
  })
  .get('/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RootModel.story_id_getParams,
    query: RootModel.story_id_getQuery,
    response: { 200: 'Story', 400: 'ProblemDetail', 401: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Story'],
      summary: 'Story: Get by Id',
      description: 'Returns story metadata, inlcuding json object with story outline',
      operationId: 'story_id_get',
    },
  })
  .put('/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.story_id_putParams,
    query: RootModel.story_id_putQuery,
    body: 'Story',
    response: { 200: 'Story', 400: 'ProblemDetail', 401: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Story'],
      summary: 'Story: Modify',
      description: 'Update story metadata, including story outline',
      operationId: 'story_id_put',
    },
  })
  .delete('/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.story_id_deleteParams,
    response: { 204: t.Void(), 400: 'ProblemDetail', 401: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Story'],
      summary: 'Story: Delete by Id',
      description: 'Remove a story and dependant data.',
      operationId: 'story_id_delete',
    },
  })
