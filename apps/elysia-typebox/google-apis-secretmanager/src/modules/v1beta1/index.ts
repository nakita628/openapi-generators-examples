import { Elysia } from 'elysia'
import {
  AutomaticSchema,
  EmptySchema,
  ListLocationsResponseSchema,
  ListSecretVersionsResponseSchema,
  ListSecretsResponseSchema,
  LocationSchema,
  ReplicaSchema,
  ReplicationSchema,
  SecretSchema,
  SecretVersionSchema,
  UserManagedSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    Automatic: AutomaticSchema,
    Empty: EmptySchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListSecretVersionsResponse: ListSecretVersionsResponseSchema,
    ListSecretsResponse: ListSecretsResponseSchema,
    Location: LocationSchema,
    Replica: ReplicaSchema,
    Replication: ReplicationSchema,
    Secret: SecretSchema,
    SecretVersion: SecretVersionSchema,
    UserManaged: UserManagedSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.secretmanagerProjectsSecretsVersionsGetParams,
    query: V1beta1Model.secretmanagerProjectsSecretsVersionsGetQuery,
    response: { 200: 'SecretVersion' },
    detail: {
      tags: ['projects'],
      description:
        'Gets metadata for a SecretVersion. `projects/*/secrets/*/versions/latest` is an alias to the `latest` SecretVersion.',
      operationId: 'secretmanager.projects.secrets.versions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.secretmanagerProjectsSecretsDeleteParams,
    query: V1beta1Model.secretmanagerProjectsSecretsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a Secret.',
      operationId: 'secretmanager.projects.secrets.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.secretmanagerProjectsSecretsPatchParams,
    query: V1beta1Model.secretmanagerProjectsSecretsPatchQuery,
    body: 'Secret',
    response: { 200: 'Secret' },
    detail: {
      tags: ['projects'],
      description: 'Updates metadata of an existing Secret.',
      operationId: 'secretmanager.projects.secrets.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.secretmanagerProjectsLocationsListParams,
    query: V1beta1Model.secretmanagerProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'secretmanager.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/secrets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.secretmanagerProjectsSecretsListParams,
    query: V1beta1Model.secretmanagerProjectsSecretsListQuery,
    response: { 200: 'ListSecretsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Secrets.',
      operationId: 'secretmanager.projects.secrets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/secrets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.secretmanagerProjectsSecretsCreateParams,
    query: V1beta1Model.secretmanagerProjectsSecretsCreateQuery,
    body: 'Secret',
    response: { 200: 'Secret' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Secret containing no SecretVersions.',
      operationId: 'secretmanager.projects.secrets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.secretmanagerProjectsSecretsVersionsListParams,
    query: V1beta1Model.secretmanagerProjectsSecretsVersionsListQuery,
    response: { 200: 'ListSecretVersionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists SecretVersions. This call does not return secret data.',
      operationId: 'secretmanager.projects.secrets.versions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
