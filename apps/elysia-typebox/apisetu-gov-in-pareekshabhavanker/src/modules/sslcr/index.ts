import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SslcrModel } from './model'

export const sslcr = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/sslcr/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SslcrModel.sslcrBody,
    response: {
      200: t.Void(),
      400: SslcrModel.sslcrResponse400,
      401: SslcrModel.sslcrResponse401,
      404: SslcrModel.sslcrResponse404,
      500: SslcrModel.sslcrResponse500,
      502: SslcrModel.sslcrResponse502,
      503: SslcrModel.sslcrResponse503,
      504: SslcrModel.sslcrResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Class X School Leaving Certificate',
      description: 'API to verify Class X School Leaving Certificate.',
      operationId: 'sslcr',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
