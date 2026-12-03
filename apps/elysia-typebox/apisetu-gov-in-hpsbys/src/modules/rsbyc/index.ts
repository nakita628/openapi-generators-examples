import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { RsbycModel } from './model'

export const rsbyc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/rsbyc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RsbycModel.rsbycBody,
    response: {
      200: t.Void(),
      400: RsbycModel.rsbycResponse400,
      401: RsbycModel.rsbycResponse401,
      404: RsbycModel.rsbycResponse404,
      500: RsbycModel.rsbycResponse500,
      502: RsbycModel.rsbycResponse502,
      503: RsbycModel.rsbycResponse503,
      504: RsbycModel.rsbycResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Health Card/ Certificate',
      description: 'API to verify Health Card/ Certificate.',
      operationId: 'rsbyc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
