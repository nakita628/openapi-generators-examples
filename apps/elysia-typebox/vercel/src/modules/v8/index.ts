import { Elysia, t } from 'elysia'
import { PaginationSchema } from '../../components/schemas'
import { V8Model } from './model'

export const v8 = new Elysia()
  .model({ Pagination: PaginationSchema })
  .post('/v8/artifacts/events', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: V8Model.recordEventsQuery,
    headers: V8Model.recordEventsHeaders,
    body: V8Model.recordEventsBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['artifacts'],
      summary: 'Record an artifacts cache usage event',
      description:
        'Records an artifacts cache usage event. The body of this request is an array of cache usage events. The supported event types are `HIT` and `MISS`. The source is either `LOCAL` the cache event was on the users filesystem cache or `REMOTE` if the cache event is for a remote cache. When the event is a `HIT` the request also accepts a number `duration` which is the time taken to generate the artifact in the cache.',
      operationId: 'recordEvents',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v8/artifacts/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: V8Model.statusQuery,
    response: {
      200: V8Model.statusResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['artifacts'],
      summary: 'Get status of Remote Caching for this principal',
      description:
        'Check the status of Remote Caching for this principal. Returns a JSON-encoded status indicating if Remote Caching is enabled, disabled, or disabled due to usage limits.',
      operationId: 'status',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v8/artifacts/:hash', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V8Model.downloadArtifactParams,
    query: V8Model.downloadArtifactQuery,
    headers: V8Model.downloadArtifactHeaders,
    response: {
      200: V8Model.downloadArtifactResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['artifacts'],
      summary: 'Download a cache artifact',
      description:
        'Downloads a cache artifact indentified by its `hash` specified on the request path. The artifact is downloaded as an octet-stream. The client should verify the content-length header and response body.',
      operationId: 'downloadArtifact',
      security: [{ bearerToken: [] }],
    },
  })
  .put('/v8/artifacts/:hash', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V8Model.uploadArtifactParams,
    query: V8Model.uploadArtifactQuery,
    headers: V8Model.uploadArtifactHeaders,
    body: V8Model.uploadArtifactBody,
    response: {
      202: V8Model.uploadArtifactResponse202,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['artifacts'],
      summary: 'Upload a cache artifact',
      description:
        'Uploads a cache artifact identified by the `hash` specified on the path. The cache artifact can then be downloaded with the provided `hash`.',
      operationId: 'uploadArtifact',
      security: [{ bearerToken: [] }],
    },
  })
  .head('/v8/artifacts/:hash', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V8Model.artifactExistsParams,
    query: V8Model.artifactExistsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['artifacts'],
      summary: 'Check if a cache artifact exists',
      description:
        'Check that a cache artifact with the given `hash` exists. This request returns response headers only and is equivalent to a `GET` request to this endpoint where the response contains no body.',
      operationId: 'artifactExists',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v8/artifacts', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V8Model.artifactQueryQuery,
    body: V8Model.artifactQueryBody,
    response: {
      200: V8Model.artifactQueryResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['artifacts'],
      summary: 'Query information about an artifact',
      description: 'Query information about an array of artifacts.',
      operationId: 'artifactQuery',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v8/artifacts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V8Model.deleteAllArtifactsQuery,
    response: {
      200: V8Model.deleteAllArtifactsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['artifacts'],
      summary: 'Delete all cache artifacts',
      description:
        'Deletes all cache artifacts stored for the authenticated team or user, clearing the Remote Cache. Subsequent builds will re-populate the cache.',
      operationId: 'deleteAllArtifacts',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v8/certs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V8Model.getCertByIdParams,
    query: V8Model.getCertByIdQuery,
    response: {
      200: V8Model.getCertByIdResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['certs'],
      summary: 'Get cert by id',
      description: 'Get cert by id',
      operationId: 'getCertById',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v8/certs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V8Model.removeCertParams,
    query: V8Model.removeCertQuery,
    response: {
      200: V8Model.removeCertResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['certs'],
      summary: 'Remove cert',
      description: 'Remove cert',
      operationId: 'removeCert',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v8/certs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V8Model.getCertsQuery,
    response: {
      200: V8Model.getCertsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['certs'],
      summary: 'Get certs',
      description: 'Get certs',
      operationId: 'getCerts',
      security: [{ bearerToken: [] }],
    },
  })
  .put('/v8/certs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V8Model.uploadCertQuery,
    body: V8Model.uploadCertBody,
    response: {
      200: V8Model.uploadCertResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['certs'],
      summary: 'Upload a cert',
      description: 'Upload a cert',
      operationId: 'uploadCert',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v8/certs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V8Model.issueCertQuery,
    body: V8Model.issueCertBody,
    response: {
      200: V8Model.issueCertResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      449: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['certs'],
      summary: 'Issue a new cert',
      description: 'Issue a new cert',
      operationId: 'issueCert',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v8/deployments/:id/files/:fileId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V8Model.getDeploymentFileContentsParams,
    query: V8Model.getDeploymentFileContentsQuery,
    response: { 400: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 410: t.Void() },
    detail: {
      tags: ['deployments'],
      summary: 'Get Deployment File Contents',
      description:
        'Allows to retrieve the content of a file by supplying the file identifier and the deployment unique identifier. The response body will contain a JSON response containing the contents of the file encoded as base64.',
      operationId: 'getDeploymentFileContents',
      security: [{ bearerToken: [] }],
    },
  })
