import { Elysia, t } from 'elysia'
import {
  ClusterGroupRequestCreateDtoSchema,
  ClusterGroupRequestResponseDtoSchema,
  UserAvatarColorSchema,
  UserResponseDtoSchema,
} from '../../components/schemas'
import { ClusterGroupsModel } from './model'

export const clusterGroups = new Elysia()
  .model({
    ClusterGroupRequestCreateDto: ClusterGroupRequestCreateDtoSchema,
    ClusterGroupRequestResponseDto: ClusterGroupRequestResponseDtoSchema,
    UserAvatarColor: UserAvatarColorSchema,
    UserResponseDto: UserResponseDtoSchema,
  })
  .get('/cluster-groups/requests', () => { throw new Error('Not implemented') }, {
    response: { 200: ClusterGroupsModel.getClusterGroupRequestsResponse200 },
    detail: {
      tags: ['Cluster groups'],
      summary: 'Retrieve cluster group requests',
      description: 'Retrieve the pending requests for the current user to join a cluster group.',
      operationId: 'getClusterGroupRequests',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/cluster-groups/requests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClusterGroupsModel.deleteClusterGroupRequestParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Cluster groups'],
      summary: 'Decline a cluster group request',
      description: 'Delete a pending request to join a cluster group.',
      operationId: 'deleteClusterGroupRequest',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/cluster-groups/requests/:id/accept', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClusterGroupsModel.acceptClusterGroupRequestParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Cluster groups'],
      summary: 'Accept a cluster group request',
      description: 'Join the cluster group the request was created for.',
      operationId: 'acceptClusterGroupRequest',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/cluster-groups/:id/leave', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClusterGroupsModel.leaveClusterGroupParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Cluster groups'],
      summary: 'Leave a cluster group',
      description: 'Move the current user into a new cluster group of their own.',
      operationId: 'leaveClusterGroup',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/cluster-groups/:id/regenerate-people', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClusterGroupsModel.clusterGroupRegeneratePeopleParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Cluster groups'],
      summary: 'Regenerate people of users in cluster group',
      description: 'Forcefully re-run facial recognition for all faces of users in this group.',
      operationId: 'clusterGroupRegeneratePeople',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/cluster-groups/:id/requests', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClusterGroupsModel.getClusterGroupRequestsForGroupParams,
    response: { 200: ClusterGroupsModel.getClusterGroupRequestsForGroupResponse200 },
    detail: {
      tags: ['Cluster groups'],
      summary: 'Retrieve the requests sent by a cluster group',
      description: 'Retrieve the pending requests for other users to join the cluster group.',
      operationId: 'getClusterGroupRequestsForGroup',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/cluster-groups/:id/requests', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClusterGroupsModel.createClusterGroupRequestParams,
    body: 'ClusterGroupRequestCreateDto',
    response: { 200: 'ClusterGroupRequestResponseDto' },
    detail: {
      tags: ['Cluster groups'],
      summary: 'Create a cluster group request',
      description: 'Ask another user to join the cluster group of the current user.',
      operationId: 'createClusterGroupRequest',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/cluster-groups/:id/users', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClusterGroupsModel.getClusterGroupUsersParams,
    response: { 200: ClusterGroupsModel.getClusterGroupUsersResponse200 },
    detail: {
      tags: ['Cluster groups'],
      summary: 'Retrieve the users of a cluster group',
      description: 'Retrieve the users that are a member of the cluster group.',
      operationId: 'getClusterGroupUsers',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
