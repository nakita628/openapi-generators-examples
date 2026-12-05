import { Elysia, t } from 'elysia'
import { ArtifactReferenceSchema, AuthErrorSchema, ErrorSchema } from '../../components/schemas'
import { IdsModel } from './model'

export const ids = new Elysia()
  .model({
    ArtifactReference: ArtifactReferenceSchema,
    AuthError: AuthErrorSchema,
    Error: ErrorSchema,
  })
  .get('/ids/globalIds/:globalId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IdsModel.getContentByGlobalIdParams,
    query: IdsModel.getContentByGlobalIdQuery,
    response: { 200: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Artifacts'],
      summary: 'Get artifact by global ID',
      description:
        'Gets the content for an artifact version in the registry using its globally unique\nidentifier.\n\nThis operation may fail for one of the following reasons:\n\n* No artifact version with this `globalId` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'getContentByGlobalId',
    },
  })
  .get('/ids/contentHashes/:contentHash/references', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdsModel.referencesByContentHashParams,
    response: {
      200: IdsModel.referencesByContentHashResponse200,
      401: 'AuthError',
      403: 'AuthError',
    },
    detail: {
      tags: ['Artifacts'],
      summary: 'List artifact references by hash',
      description:
        'Returns a list containing all the artifact references using the artifact content hash.\n\nThis operation may fail for one of the following reasons:\n\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'referencesByContentHash',
    },
  })
  .get('/ids/contentIds/:contentId/references', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdsModel.referencesByContentIdParams,
    response: {
      200: IdsModel.referencesByContentIdResponse200,
      401: 'AuthError',
      403: 'AuthError',
    },
    detail: {
      tags: ['Artifacts'],
      summary: 'List artifact references by content ID',
      description:
        'Returns a list containing all the artifact references using the artifact content ID.\n\nThis operation may fail for one of the following reasons:\n\n* A server error occurred (HTTP error `500`)',
      operationId: 'referencesByContentId',
    },
  })
  .get('/ids/globalIds/:globalId/references', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IdsModel.referencesByGlobalIdParams,
    query: IdsModel.referencesByGlobalIdQuery,
    response: { 200: IdsModel.referencesByGlobalIdResponse200, 401: 'AuthError', 403: 'AuthError' },
    detail: {
      tags: ['Artifacts'],
      summary: 'List artifact references by global ID',
      description:
        'Returns a list containing all the artifact references using the artifact global ID.\n\nThis operation may fail for one of the following reasons:\n\n* A server error occurred (HTTP error `500`)',
      operationId: 'referencesByGlobalId',
    },
  })
  .get('/ids/contentIds/:contentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdsModel.getContentByIdParams,
    response: { 200: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Artifacts'],
      summary: 'Get artifact content by ID',
      description:
        'Gets the content for an artifact version in the registry using the unique content\nidentifier for that content.  This content ID may be shared by multiple artifact\nversions in the case where the artifact versions are identical.\n\nThis operation may fail for one of the following reasons:\n\n* No content with this `contentId` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'getContentById',
    },
  })
  .get('/ids/contentHashes/:contentHash', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdsModel.getContentByHashParams,
    response: { 200: t.Void(), 401: 'AuthError', 403: 'AuthError', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Artifacts'],
      summary: 'Get artifact content by SHA-256 hash',
      description:
        'Gets the content for an artifact version in the registry using the \nSHA-256 hash of the content.  This content hash may be shared by multiple artifact\nversions in the case where the artifact versions have identical content.\n\nThis operation may fail for one of the following reasons:\n\n* No content with this `contentHash` exists (HTTP error `404`)\n* A server error occurred (HTTP error `500`)\n',
      operationId: 'getContentByHash',
    },
  })
