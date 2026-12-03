import { Elysia, t } from 'elysia'
import {
  HmacKeySchema,
  HmacKeyMetadataSchema,
  HmacKeysMetadataSchema,
  ServiceAccountSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    HmacKey: HmacKeySchema,
    HmacKeyMetadata: HmacKeyMetadataSchema,
    HmacKeysMetadata: HmacKeysMetadataSchema,
    ServiceAccount: ServiceAccountSchema,
  })
  .get('/projects/:projectId/hmacKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.storageProjectsHmacKeysListParams,
    query: ProjectsModel.storageProjectsHmacKeysListQuery,
    response: { 200: 'HmacKeysMetadata' },
    detail: {
      tags: ['projects'],
      description: 'Retrieves a list of HMAC keys matching the criteria.',
      operationId: 'storage.projects.hmacKeys.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
      ],
    },
  })
  .post('/projects/:projectId/hmacKeys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.storageProjectsHmacKeysCreateParams,
    query: ProjectsModel.storageProjectsHmacKeysCreateQuery,
    response: { 200: 'HmacKey' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new HMAC key for the specified service account.',
      operationId: 'storage.projects.hmacKeys.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
    },
  })
  .get('/projects/:projectId/hmacKeys/:accessId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.storageProjectsHmacKeysGetParams,
    query: ProjectsModel.storageProjectsHmacKeysGetQuery,
    response: { 200: 'HmacKeyMetadata' },
    detail: {
      tags: ['projects'],
      description: "Retrieves an HMAC key's metadata",
      operationId: 'storage.projects.hmacKeys.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
      ],
    },
  })
  .put('/projects/:projectId/hmacKeys/:accessId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.storageProjectsHmacKeysUpdateParams,
    query: ProjectsModel.storageProjectsHmacKeysUpdateQuery,
    body: 'HmacKeyMetadata',
    response: { 200: 'HmacKeyMetadata' },
    detail: {
      tags: ['projects'],
      description:
        'Updates the state of an HMAC key. See the HMAC Key resource descriptor for valid states.',
      operationId: 'storage.projects.hmacKeys.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
      ],
    },
  })
  .delete('/projects/:projectId/hmacKeys/:accessId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.storageProjectsHmacKeysDeleteParams,
    query: ProjectsModel.storageProjectsHmacKeysDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      description: 'Deletes an HMAC key.',
      operationId: 'storage.projects.hmacKeys.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
    },
  })
  .get('/projects/:projectId/serviceAccount', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.storageProjectsServiceAccountGetParams,
    query: ProjectsModel.storageProjectsServiceAccountGetQuery,
    response: { 200: 'ServiceAccount' },
    detail: {
      tags: ['projects'],
      description: "Get the email address of this project's Google Cloud Storage service account.",
      operationId: 'storage.projects.serviceAccount.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.full_control'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.full_control'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_only'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/devstorage.read_write'],
          Oauth2c: ['https://www.googleapis.com/auth/devstorage.read_write'],
        },
      ],
    },
  })
