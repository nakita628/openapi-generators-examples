import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PodocModel } from './model'

export const podoc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/podoc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PodocModel.podocBody,
    response: {
      200: t.Void(),
      400: PodocModel.podocResponse400,
      401: PodocModel.podocResponse401,
      404: PodocModel.podocResponse404,
      500: PodocModel.podocResponse500,
      502: PodocModel.podocResponse502,
      503: PodocModel.podocResponse503,
      504: PodocModel.podocResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Policy Document',
      description: 'API to verify Policy Document.',
      operationId: 'podoc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
