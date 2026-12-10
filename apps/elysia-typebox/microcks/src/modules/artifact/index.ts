import { Elysia, t } from 'elysia'
import { ArtifactModel } from './model'

export const artifact = new Elysia().post('/artifact/upload', ({ query, body }) => { throw new Error('Not implemented') }, {
  query: ArtifactModel.uploadArtifactQuery,
  body: ArtifactModel.uploadArtifactBody,
  response: { 201: t.Void(), 204: t.Void(), 400: t.Void() },
  detail: {
    tags: ['job'],
    summary: 'Upload an artifact',
    description: 'Uploads an artifact to be imported by Microcks.',
    operationId: 'uploadArtifact',
    security: [{ 'jwt-bearer': ['user'] }],
  },
})
