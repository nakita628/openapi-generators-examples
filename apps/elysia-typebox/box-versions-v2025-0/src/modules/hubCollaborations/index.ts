import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  GroupBaseSchema,
  GroupMiniSchema,
  HubBaseSchema,
  HubAccessGranteeSchema,
  HubCollaborationSchema,
  HubCollaborationCreateRequestSchema,
  HubCollaborationUpdateRequestSchema,
  HubCollaborationUserSchema,
  HubCollaborationsSchema,
  TermsOfServiceBaseSchema,
  UserBaseSchema,
} from '../../components/schemas'
import { HubCollaborationsModel } from './model'

export const hubCollaborations = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    GroupBase: GroupBaseSchema,
    GroupMini: GroupMiniSchema,
    HubBase: HubBaseSchema,
    HubAccessGrantee: HubAccessGranteeSchema,
    HubCollaboration: HubCollaborationSchema,
    HubCollaborationCreateRequest: HubCollaborationCreateRequestSchema,
    HubCollaborationUpdateRequest: HubCollaborationUpdateRequestSchema,
    HubCollaborationUser: HubCollaborationUserSchema,
    HubCollaborations: HubCollaborationsSchema,
    TermsOfServiceBase: TermsOfServiceBaseSchema,
    UserBase: UserBaseSchema,
  })
  .get('/hub_collaborations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: HubCollaborationsModel.getHubCollaborationsV20250Query,
    headers: HubCollaborationsModel.getHubCollaborationsV20250Headers,
    response: {
      200: 'HubCollaborations',
      401: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Hub Collaborations'],
      summary: 'Get Box Hub collaborations',
      description: 'Retrieves all collaborations for a Box Hub.',
      operationId: 'get_hub_collaborations_v2025.0',
    },
  })
  .post('/hub_collaborations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: HubCollaborationsModel.postHubCollaborationsV20250Headers,
    body: 'HubCollaborationCreateRequest',
    response: { 201: 'HubCollaboration', 403: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Hub Collaborations'],
      summary: 'Create Box Hub collaboration',
      description:
        'Adds a collaboration for a single user or a single group to a Box Hub.\n\nCollaborations can be created using email address, user IDs, or group IDs.',
      operationId: 'post_hub_collaborations_v2025.0',
    },
  })
  .get('/hub_collaborations/:hub_collaboration_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HubCollaborationsModel.getHubCollaborationsIdV20250Params,
    headers: HubCollaborationsModel.getHubCollaborationsIdV20250Headers,
    response: {
      200: 'HubCollaboration',
      401: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Hub Collaborations'],
      summary: 'Get Box Hub collaboration by collaboration ID',
      description: 'Retrieves details for a Box Hub collaboration by collaboration ID.',
      operationId: 'get_hub_collaborations_id_v2025.0',
    },
  })
  .put('/hub_collaborations/:hub_collaboration_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: HubCollaborationsModel.putHubCollaborationsIdV20250Params,
    headers: HubCollaborationsModel.putHubCollaborationsIdV20250Headers,
    body: 'HubCollaborationUpdateRequest',
    response: { 200: 'HubCollaboration', 403: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Hub Collaborations'],
      summary: 'Update Box Hub collaboration',
      description: 'Updates a Box Hub collaboration.\nCan be used to change the Box Hub role.',
      operationId: 'put_hub_collaborations_id_v2025.0',
    },
  })
  .delete('/hub_collaborations/:hub_collaboration_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: HubCollaborationsModel.deleteHubCollaborationsIdV20250Params,
    headers: HubCollaborationsModel.deleteHubCollaborationsIdV20250Headers,
    response: { 204: t.Void(), 404: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Box Hub Collaborations'],
      summary: 'Remove Box Hub collaboration',
      description: 'Deletes a single Box Hub collaboration.',
      operationId: 'delete_hub_collaborations_id_v2025.0',
    },
  })
