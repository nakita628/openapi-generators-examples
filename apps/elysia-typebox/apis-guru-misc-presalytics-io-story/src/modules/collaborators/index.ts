import { Elysia, t } from 'elysia'
import {
  AddNewCollaboratorRequestSchema,
  BaseModelSchema,
  CollaboratorBulkUpdateRequestSchema,
  ModifyInactiveCollaboratorSchema,
  PermissionTypeSchema,
  ProblemDetailSchema,
  StoryCollaboratorSchema,
} from '../../components/schemas'
import { CollaboratorsModel } from './model'

export const collaborators = new Elysia()
  .model({
    AddNewCollaboratorRequest: AddNewCollaboratorRequestSchema,
    BaseModel: BaseModelSchema,
    CollaboratorBulkUpdateRequest: CollaboratorBulkUpdateRequestSchema,
    ModifyInactiveCollaborator: ModifyInactiveCollaboratorSchema,
    PermissionType: PermissionTypeSchema,
    ProblemDetail: ProblemDetailSchema,
    StoryCollaborator: StoryCollaboratorSchema,
  })
  .post('/collaborators', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CollaboratorBulkUpdateRequest',
    response: {
      200: CollaboratorsModel.collaborators_postResponse200,
      401: 'ProblemDetail',
      403: 'ProblemDetail',
      404: 'ProblemDetail',
    },
    detail: {
      tags: ['Restricted'],
      summary: 'Collborators: Bulk Update (Admin Only)',
      description:
        'Allows for bulk updates on collaborator metadata.  Restricted to internal admins',
      operationId: 'collaborators_post',
    },
  })
  .get('/:id/collaborators', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollaboratorsModel.story_id_collaborators_getParams,
    response: {
      200: CollaboratorsModel.story_id_collaborators_getResponse200,
      400: 'ProblemDetail',
      401: 'ProblemDetail',
      404: 'ProblemDetail',
    },
    detail: {
      tags: ['Story Collaborators'],
      summary: 'Story Collaborators: List',
      description: 'Gets a list users that can read or edit this story',
      operationId: 'story_id_collaborators_get',
    },
  })
  .post('/:id/collaborators', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CollaboratorsModel.story_id_collaborators_postParams,
    body: 'AddNewCollaboratorRequest',
    response: {
      200: 'StoryCollaborator',
      400: 'ProblemDetail',
      401: 'ProblemDetail',
      404: 'ProblemDetail',
    },
    detail: {
      tags: ['Story Collaborators'],
      summary: 'Story Collaborators: Add New User',
      description: 'Add a colloborator to this story',
      operationId: 'story_id_collaborators_post',
    },
  })
  .get(
    '/:id/collaborators/authorize/:story_collaborator_userid/:permissiontype',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CollaboratorsModel.story_id_collaborators_userid_permissiontype_getParams,
      response: { 204: t.Void(), 401: 'ProblemDetail', 403: 'ProblemDetail', 404: 'ProblemDetail' },
      detail: {
        tags: ['Permissions'],
        summary: 'Permissions: Story Authorization for a User',
        description:
          'Check whether user have certain types of permissions.  Use http status codes to understand if permission is granted - 204 = Granted, 403 = Forbidden',
        operationId: 'story_id_collaborators_userid_permissiontype_get',
      },
    },
  )
  .post('/:id/collaborators/inactive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CollaboratorsModel.story_id_collaborators_inactive_postParams,
    body: 'ModifyInactiveCollaborator',
    response: {
      200: 'StoryCollaborator',
      204: t.Void(),
      400: 'ProblemDetail',
      401: 'ProblemDetail',
      404: 'ProblemDetail',
    },
    detail: {
      tags: ['Story Collaborators'],
      summary: 'Story Collaborators: Edit Inactive User Permission',
      description: 'Edit story permissions for inactive users.  Requires admin rights.',
      operationId: 'story_id_collaborators_inactive_post',
    },
  })
  .get('/:id/collaborators/:story_collaborator_userid', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollaboratorsModel.story_id_collaborators_userid_getParams,
    response: {
      200: 'StoryCollaborator',
      400: 'ProblemDetail',
      401: 'ProblemDetail',
      404: 'ProblemDetail',
    },
    detail: {
      tags: ['Story Collaborators'],
      summary: 'Story Collaborators: Access Permissions',
      description:
        'Data to help you understand the access rights of a particular collaborator on this story',
      operationId: 'story_id_collaborators_userid_get',
    },
  })
  .put('/:id/collaborators/:story_collaborator_userid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CollaboratorsModel.story_id_collaborators_userid_putParams,
    body: 'StoryCollaborator',
    response: {
      200: 'StoryCollaborator',
      400: 'ProblemDetail',
      401: 'ProblemDetail',
      404: 'ProblemDetail',
    },
    detail: {
      tags: ['Story Collaborators'],
      summary: 'Story Collaborators: Edit Access Rights',
      description: "Modify a user's access right to this story (e.g., grant edit permissions)",
      operationId: 'story_id_collaborators_userid_put',
    },
  })
  .delete('/:id/collaborators/:story_collaborator_userid', ({ params }) => { throw new Error('Not implemented') }, {
    params: CollaboratorsModel.story_id_collaborators_userid_deleteParams,
    response: { 204: t.Void(), 400: 'ProblemDetail', 401: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Story Collaborators'],
      summary: 'Story Collaborators: Remove User',
      description: 'Remove a collaborator from this story',
      operationId: 'story_id_collaborators_userid_delete',
    },
  })
