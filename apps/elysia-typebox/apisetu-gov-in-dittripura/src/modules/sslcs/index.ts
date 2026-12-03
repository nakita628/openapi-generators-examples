import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SslcsModel } from './model'

export const sslcs = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/sslcs/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SslcsModel.sslcsBody,
    response: {
      200: t.Void(),
      400: SslcsModel.sslcsResponse400,
      401: SslcsModel.sslcsResponse401,
      404: SslcsModel.sslcsResponse404,
      500: SslcsModel.sslcsResponse500,
      502: SslcsModel.sslcsResponse502,
      503: SslcsModel.sslcsResponse503,
      504: SslcsModel.sslcsResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Standardized Agency Systems (SAS) Agent License',
      description: 'API to verify Standardized Agency Systems (SAS) Agent License.',
      operationId: 'sslcs',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
