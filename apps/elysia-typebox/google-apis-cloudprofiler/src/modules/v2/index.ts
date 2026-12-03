import { Elysia } from 'elysia'
import {
  CreateProfileRequestSchema,
  DeploymentSchema,
  ProfileSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    CreateProfileRequest: CreateProfileRequestSchema,
    Deployment: DeploymentSchema,
    Profile: ProfileSchema,
  })
  .patch('/v2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.cloudprofilerProjectsProfilesPatchParams,
    query: V2Model.cloudprofilerProjectsProfilesPatchQuery,
    body: 'Profile',
    response: { 200: 'Profile' },
    detail: {
      tags: ['projects'],
      description:
        'UpdateProfile updates the profile bytes and labels on the profile resource created in the online mode. Updating the bytes for profiles created in the offline mode is currently not supported: the profile content must be provided at the time of the profile creation.',
      operationId: 'cloudprofiler.projects.profiles.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.write'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.write'],
        },
      ],
    },
  })
  .post('/v2/:parent/profiles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.cloudprofilerProjectsProfilesCreateParams,
    query: V2Model.cloudprofilerProjectsProfilesCreateQuery,
    body: 'CreateProfileRequest',
    response: { 200: 'Profile' },
    detail: {
      tags: ['projects'],
      description:
        'CreateProfile creates a new profile resource in the online mode. The server ensures that the new profiles are created at a constant rate per deployment, so the creation request may hang for some time until the next profile session is available. The request may fail with ABORTED error if the creation is not available within ~1m, the response will indicate the duration of the backoff the client should take before attempting creating a profile again. The backoff duration is returned in google.rpc.RetryInfo extension on the response status. To a gRPC client, the extension will be return as a binary-serialized proto in the trailing metadata item named "google.rpc.retryinfo-bin". ',
      operationId: 'cloudprofiler.projects.profiles.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.write'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.write'],
        },
      ],
    },
  })
  .post('/v2/:parent/profiles:createOffline', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.cloudprofilerProjectsProfilesCreateOfflineParams,
    query: V2Model.cloudprofilerProjectsProfilesCreateOfflineQuery,
    body: 'Profile',
    response: { 200: 'Profile' },
    detail: {
      tags: ['projects'],
      description:
        'CreateOfflineProfile creates a new profile resource in the offline mode. The client provides the profile to create along with the profile bytes, the server records it.',
      operationId: 'cloudprofiler.projects.profiles.createOffline',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/monitoring.write'],
          Oauth2c: ['https://www.googleapis.com/auth/monitoring.write'],
        },
      ],
    },
  })
