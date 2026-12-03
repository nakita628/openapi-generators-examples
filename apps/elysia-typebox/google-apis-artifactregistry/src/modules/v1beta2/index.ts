import { Elysia } from 'elysia'
import {
  GoogleDevtoolsArtifactregistryV1beta2FileSchema,
  HashSchema,
  ImportAptArtifactsGcsSourceSchema,
  ImportAptArtifactsRequestSchema,
  ImportYumArtifactsGcsSourceSchema,
  ImportYumArtifactsRequestSchema,
  ListFilesResponseSchema,
  ListLocationsResponseSchema,
  ListPackagesResponseSchema,
  ListRepositoriesResponseSchema,
  ListTagsResponseSchema,
  ListVersionsResponseSchema,
  LocationSchema,
  MavenRepositoryConfigSchema,
  OperationSchema,
  PackageSchema,
  RepositorySchema,
  StatusSchema,
  TagSchema,
  UploadAptArtifactMediaResponseSchema,
  UploadAptArtifactRequestSchema,
  UploadYumArtifactMediaResponseSchema,
  UploadYumArtifactRequestSchema,
  VersionSchema,
} from '../../components/schemas'
import { V1beta2Model } from './model'

export const v1beta2 = new Elysia()
  .model({
    GoogleDevtoolsArtifactregistryV1beta2File: GoogleDevtoolsArtifactregistryV1beta2FileSchema,
    Hash: HashSchema,
    ImportAptArtifactsGcsSource: ImportAptArtifactsGcsSourceSchema,
    ImportAptArtifactsRequest: ImportAptArtifactsRequestSchema,
    ImportYumArtifactsGcsSource: ImportYumArtifactsGcsSourceSchema,
    ImportYumArtifactsRequest: ImportYumArtifactsRequestSchema,
    ListFilesResponse: ListFilesResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListPackagesResponse: ListPackagesResponseSchema,
    ListRepositoriesResponse: ListRepositoriesResponseSchema,
    ListTagsResponse: ListTagsResponseSchema,
    ListVersionsResponse: ListVersionsResponseSchema,
    Location: LocationSchema,
    MavenRepositoryConfig: MavenRepositoryConfigSchema,
    Operation: OperationSchema,
    Package: PackageSchema,
    Repository: RepositorySchema,
    Status: StatusSchema,
    Tag: TagSchema,
    UploadAptArtifactMediaResponse: UploadAptArtifactMediaResponseSchema,
    UploadAptArtifactRequest: UploadAptArtifactRequestSchema,
    UploadYumArtifactMediaResponse: UploadYumArtifactMediaResponseSchema,
    UploadYumArtifactRequest: UploadYumArtifactRequestSchema,
    Version: VersionSchema,
  })
  .get('/v1beta2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsRepositoriesPackagesVersionsGetParams,
    query: V1beta2Model.artifactregistryProjectsLocationsRepositoriesPackagesVersionsGetQuery,
    response: { 200: 'Version' },
    detail: {
      tags: ['projects'],
      description: 'Gets a version',
      operationId: 'artifactregistry.projects.locations.repositories.packages.versions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .delete('/v1beta2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsRepositoriesPackagesVersionsDeleteParams,
    query: V1beta2Model.artifactregistryProjectsLocationsRepositoriesPackagesVersionsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes a version and all of its content. The returned operation will complete once the version has been deleted.',
      operationId: 'artifactregistry.projects.locations.repositories.packages.versions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsRepositoriesPackagesTagsPatchParams,
    query: V1beta2Model.artifactregistryProjectsLocationsRepositoriesPackagesTagsPatchQuery,
    body: 'Tag',
    response: { 200: 'Tag' },
    detail: {
      tags: ['projects'],
      description: 'Updates a tag.',
      operationId: 'artifactregistry.projects.locations.repositories.packages.tags.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta2/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsListParams,
    query: V1beta2Model.artifactregistryProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'artifactregistry.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v1beta2/:parent/aptArtifacts:create', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsRepositoriesAptArtifactsUploadParams,
    query: V1beta2Model.artifactregistryProjectsLocationsRepositoriesAptArtifactsUploadQuery,
    body: 'UploadAptArtifactRequest',
    response: { 200: 'UploadAptArtifactMediaResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Directly uploads an Apt artifact. The returned Operation will complete once the resources are uploaded. Package, Version, and File resources are created based on the imported artifact. Imported artifacts that conflict with existing resources are ignored.',
      operationId: 'artifactregistry.projects.locations.repositories.aptArtifacts.upload',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta2/:parent/aptArtifacts:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsRepositoriesAptArtifactsImportParams,
    query: V1beta2Model.artifactregistryProjectsLocationsRepositoriesAptArtifactsImportQuery,
    body: 'ImportAptArtifactsRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Imports Apt artifacts. The returned Operation will complete once the resources are imported. Package, Version, and File resources are created based on the imported artifacts. Imported artifacts that conflict with existing resources are ignored.',
      operationId: 'artifactregistry.projects.locations.repositories.aptArtifacts.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta2/:parent/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsRepositoriesFilesListParams,
    query: V1beta2Model.artifactregistryProjectsLocationsRepositoriesFilesListQuery,
    response: { 200: 'ListFilesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists files.',
      operationId: 'artifactregistry.projects.locations.repositories.files.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/v1beta2/:parent/packages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsRepositoriesPackagesListParams,
    query: V1beta2Model.artifactregistryProjectsLocationsRepositoriesPackagesListQuery,
    response: { 200: 'ListPackagesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists packages.',
      operationId: 'artifactregistry.projects.locations.repositories.packages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .get('/v1beta2/:parent/repositories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsRepositoriesListParams,
    query: V1beta2Model.artifactregistryProjectsLocationsRepositoriesListQuery,
    response: { 200: 'ListRepositoriesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists repositories.',
      operationId: 'artifactregistry.projects.locations.repositories.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v1beta2/:parent/repositories', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsRepositoriesCreateParams,
    query: V1beta2Model.artifactregistryProjectsLocationsRepositoriesCreateQuery,
    body: 'Repository',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a repository. The returned Operation will finish once the repository has been created. Its response will be the created Repository.',
      operationId: 'artifactregistry.projects.locations.repositories.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta2/:parent/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsRepositoriesPackagesTagsListParams,
    query: V1beta2Model.artifactregistryProjectsLocationsRepositoriesPackagesTagsListQuery,
    response: { 200: 'ListTagsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists tags.',
      operationId: 'artifactregistry.projects.locations.repositories.packages.tags.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v1beta2/:parent/tags', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsRepositoriesPackagesTagsCreateParams,
    query: V1beta2Model.artifactregistryProjectsLocationsRepositoriesPackagesTagsCreateQuery,
    body: 'Tag',
    response: { 200: 'Tag' },
    detail: {
      tags: ['projects'],
      description: 'Creates a tag.',
      operationId: 'artifactregistry.projects.locations.repositories.packages.tags.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta2/:parent/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsRepositoriesPackagesVersionsListParams,
    query: V1beta2Model.artifactregistryProjectsLocationsRepositoriesPackagesVersionsListQuery,
    response: { 200: 'ListVersionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists versions.',
      operationId: 'artifactregistry.projects.locations.repositories.packages.versions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
    },
  })
  .post('/v1beta2/:parent/yumArtifacts:create', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsRepositoriesYumArtifactsUploadParams,
    query: V1beta2Model.artifactregistryProjectsLocationsRepositoriesYumArtifactsUploadQuery,
    body: 'UploadYumArtifactRequest',
    response: { 200: 'UploadYumArtifactMediaResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Directly uploads a Yum artifact. The returned Operation will complete once the resources are uploaded. Package, Version, and File resources are created based on the imported artifact. Imported artifacts that conflict with existing resources are ignored.',
      operationId: 'artifactregistry.projects.locations.repositories.yumArtifacts.upload',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta2/:parent/yumArtifacts:import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.artifactregistryProjectsLocationsRepositoriesYumArtifactsImportParams,
    query: V1beta2Model.artifactregistryProjectsLocationsRepositoriesYumArtifactsImportQuery,
    body: 'ImportYumArtifactsRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Imports Yum (RPM) artifacts. The returned Operation will complete once the resources are imported. Package, Version, and File resources are created based on the imported artifacts. Imported artifacts that conflict with existing resources are ignored.',
      operationId: 'artifactregistry.projects.locations.repositories.yumArtifacts.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
