import { Elysia, t } from 'elysia'
import {
  ApiSchema,
  ApiDeploymentSchema,
  ApiSpecSchema,
  ApiVersionSchema,
  ArtifactSchema,
  GoogleProtobufAnySchema,
  ListApiDeploymentsResponseSchema,
  ListApiSpecsResponseSchema,
  ListApiVersionsResponseSchema,
  ListApisResponseSchema,
  ListArtifactsResponseSchema,
  StatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Api: ApiSchema,
    ApiDeployment: ApiDeploymentSchema,
    ApiSpec: ApiSpecSchema,
    ApiVersion: ApiVersionSchema,
    Artifact: ArtifactSchema,
    GoogleProtobufAny: GoogleProtobufAnySchema,
    ListApiDeploymentsResponse: ListApiDeploymentsResponseSchema,
    ListApiSpecsResponse: ListApiSpecsResponseSchema,
    ListApiVersionsResponse: ListApiVersionsResponseSchema,
    ListApisResponse: ListApisResponseSchema,
    ListArtifactsResponse: ListArtifactsResponseSchema,
    Status: StatusSchema,
  })
  .get('/v1/projects/:project/locations/:location/apis', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.Registry_ListApisParams,
    query: V1Model.Registry_ListApisQuery,
    response: { 200: 'ListApisResponse', default: 'Status' },
    detail: {
      tags: ['Registry'],
      description: 'ListApis returns matching APIs.',
      operationId: 'Registry_ListApis',
    },
  })
  .post('/v1/projects/:project/locations/:location/apis', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.Registry_CreateApiParams,
    query: V1Model.Registry_CreateApiQuery,
    body: 'Api',
    response: { 200: 'Api', default: 'Status' },
    detail: {
      tags: ['Registry'],
      description: 'CreateApi creates a specified API.',
      operationId: 'Registry_CreateApi',
    },
  })
  .get('/v1/projects/:project/locations/:location/apis/:api', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.Registry_GetApiParams,
    response: { 200: 'Api', default: 'Status' },
    detail: {
      tags: ['Registry'],
      description: 'GetApi returns a specified API.',
      operationId: 'Registry_GetApi',
    },
  })
  .delete('/v1/projects/:project/locations/:location/apis/:api', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.Registry_DeleteApiParams,
    query: V1Model.Registry_DeleteApiQuery,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['Registry'],
      description: 'DeleteApi removes a specified API and all of the resources that it\n owns.',
      operationId: 'Registry_DeleteApi',
    },
  })
  .patch('/v1/projects/:project/locations/:location/apis/:api', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.Registry_UpdateApiParams,
    query: V1Model.Registry_UpdateApiQuery,
    body: 'Api',
    response: { 200: 'Api', default: 'Status' },
    detail: {
      tags: ['Registry'],
      description: 'UpdateApi can be used to modify a specified API.',
      operationId: 'Registry_UpdateApi',
    },
  })
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.Registry_ListApiDeploymentsParams,
      query: V1Model.Registry_ListApiDeploymentsQuery,
      response: { 200: 'ListApiDeploymentsResponse', default: 'Status' },
      detail: {
        tags: ['Registry'],
        description: 'ListApiDeployments returns matching deployments.',
        operationId: 'Registry_ListApiDeployments',
      },
    },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/deployments',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.Registry_CreateApiDeploymentParams,
      query: V1Model.Registry_CreateApiDeploymentQuery,
      body: 'ApiDeployment',
      response: { 200: 'ApiDeployment', default: 'Status' },
      detail: {
        tags: ['Registry'],
        description: 'CreateApiDeployment creates a specified deployment.',
        operationId: 'Registry_CreateApiDeployment',
      },
    },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.Registry_GetApiDeploymentParams,
      response: { 200: 'ApiDeployment', default: 'Status' },
      detail: {
        tags: ['Registry'],
        description: 'GetApiDeployment returns a specified deployment.',
        operationId: 'Registry_GetApiDeployment',
      },
    },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.Registry_DeleteApiDeploymentParams,
      query: V1Model.Registry_DeleteApiDeploymentQuery,
      response: { 200: t.Void(), default: 'Status' },
      detail: {
        tags: ['Registry'],
        description:
          'DeleteApiDeployment removes a specified deployment, all revisions, and all\n child resources (e.g. artifacts).',
        operationId: 'Registry_DeleteApiDeployment',
      },
    },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/deployments/:deployment',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.Registry_UpdateApiDeploymentParams,
      query: V1Model.Registry_UpdateApiDeploymentQuery,
      body: 'ApiDeployment',
      response: { 200: 'ApiDeployment', default: 'Status' },
      detail: {
        tags: ['Registry'],
        description: 'UpdateApiDeployment can be used to modify a specified deployment.',
        operationId: 'Registry_UpdateApiDeployment',
      },
    },
  )
  .get('/v1/projects/:project/locations/:location/apis/:api/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.Registry_ListApiVersionsParams,
    query: V1Model.Registry_ListApiVersionsQuery,
    response: { 200: 'ListApiVersionsResponse', default: 'Status' },
    detail: {
      tags: ['Registry'],
      description: 'ListApiVersions returns matching versions.',
      operationId: 'Registry_ListApiVersions',
    },
  })
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.Registry_CreateApiVersionParams,
      query: V1Model.Registry_CreateApiVersionQuery,
      body: 'ApiVersion',
      response: { 200: 'ApiVersion', default: 'Status' },
      detail: {
        tags: ['Registry'],
        description: 'CreateApiVersion creates a specified version.',
        operationId: 'Registry_CreateApiVersion',
      },
    },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.Registry_GetApiVersionParams,
      response: { 200: 'ApiVersion', default: 'Status' },
      detail: {
        tags: ['Registry'],
        description: 'GetApiVersion returns a specified version.',
        operationId: 'Registry_GetApiVersion',
      },
    },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.Registry_DeleteApiVersionParams,
      query: V1Model.Registry_DeleteApiVersionQuery,
      response: { 200: t.Void(), default: 'Status' },
      detail: {
        tags: ['Registry'],
        description:
          'DeleteApiVersion removes a specified version and all of the resources that\n it owns.',
        operationId: 'Registry_DeleteApiVersion',
      },
    },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.Registry_UpdateApiVersionParams,
      query: V1Model.Registry_UpdateApiVersionQuery,
      body: 'ApiVersion',
      response: { 200: 'ApiVersion', default: 'Status' },
      detail: {
        tags: ['Registry'],
        description: 'UpdateApiVersion can be used to modify a specified version.',
        operationId: 'Registry_UpdateApiVersion',
      },
    },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.Registry_ListApiSpecsParams,
      query: V1Model.Registry_ListApiSpecsQuery,
      response: { 200: 'ListApiSpecsResponse', default: 'Status' },
      detail: {
        tags: ['Registry'],
        description: 'ListApiSpecs returns matching specs.',
        operationId: 'Registry_ListApiSpecs',
      },
    },
  )
  .post(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.Registry_CreateApiSpecParams,
      query: V1Model.Registry_CreateApiSpecQuery,
      body: 'ApiSpec',
      response: { 200: 'ApiSpec', default: 'Status' },
      detail: {
        tags: ['Registry'],
        description: 'CreateApiSpec creates a specified spec.',
        operationId: 'Registry_CreateApiSpec',
      },
    },
  )
  .get(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.Registry_GetApiSpecParams,
      response: { 200: 'ApiSpec', default: 'Status' },
      detail: {
        tags: ['Registry'],
        description: 'GetApiSpec returns a specified spec.',
        operationId: 'Registry_GetApiSpec',
      },
    },
  )
  .delete(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.Registry_DeleteApiSpecParams,
      query: V1Model.Registry_DeleteApiSpecQuery,
      response: { 200: t.Void(), default: 'Status' },
      detail: {
        tags: ['Registry'],
        description:
          'DeleteApiSpec removes a specified spec, all revisions, and all child\n resources (e.g. artifacts).',
        operationId: 'Registry_DeleteApiSpec',
      },
    },
  )
  .patch(
    '/v1/projects/:project/locations/:location/apis/:api/versions/:version/specs/:spec',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.Registry_UpdateApiSpecParams,
      query: V1Model.Registry_UpdateApiSpecQuery,
      body: 'ApiSpec',
      response: { 200: 'ApiSpec', default: 'Status' },
      detail: {
        tags: ['Registry'],
        description: 'UpdateApiSpec can be used to modify a specified spec.',
        operationId: 'Registry_UpdateApiSpec',
      },
    },
  )
  .get('/v1/projects/:project/locations/:location/artifacts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.Registry_ListArtifactsParams,
    query: V1Model.Registry_ListArtifactsQuery,
    response: { 200: 'ListArtifactsResponse', default: 'Status' },
    detail: {
      tags: ['Registry'],
      description: 'ListArtifacts returns matching artifacts.',
      operationId: 'Registry_ListArtifacts',
    },
  })
  .post('/v1/projects/:project/locations/:location/artifacts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.Registry_CreateArtifactParams,
    query: V1Model.Registry_CreateArtifactQuery,
    body: 'Artifact',
    response: { 200: 'Artifact', default: 'Status' },
    detail: {
      tags: ['Registry'],
      description: 'CreateArtifact creates a specified artifact.',
      operationId: 'Registry_CreateArtifact',
    },
  })
  .get('/v1/projects/:project/locations/:location/artifacts/:artifact', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.Registry_GetArtifactParams,
    response: { 200: 'Artifact', default: 'Status' },
    detail: {
      tags: ['Registry'],
      description: 'GetArtifact returns a specified artifact.',
      operationId: 'Registry_GetArtifact',
    },
  })
  .put('/v1/projects/:project/locations/:location/artifacts/:artifact', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.Registry_ReplaceArtifactParams,
    body: 'Artifact',
    response: { 200: 'Artifact', default: 'Status' },
    detail: {
      tags: ['Registry'],
      description: 'ReplaceArtifact can be used to replace a specified artifact.',
      operationId: 'Registry_ReplaceArtifact',
    },
  })
  .delete('/v1/projects/:project/locations/:location/artifacts/:artifact', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.Registry_DeleteArtifactParams,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['Registry'],
      description: 'DeleteArtifact removes a specified artifact.',
      operationId: 'Registry_DeleteArtifact',
    },
  })
