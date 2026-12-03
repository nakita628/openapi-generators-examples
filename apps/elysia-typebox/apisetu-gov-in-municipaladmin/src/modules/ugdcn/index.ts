import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { UgdcnModel } from './model'

export const ugdcn = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/ugdcn/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: UgdcnModel.ugdcnBody,
    response: {
      200: t.Void(),
      400: UgdcnModel.ugdcnResponse400,
      401: UgdcnModel.ugdcnResponse401,
      404: UgdcnModel.ugdcnResponse404,
      500: UgdcnModel.ugdcnResponse500,
      502: UgdcnModel.ugdcnResponse502,
      503: UgdcnModel.ugdcnResponse503,
      504: UgdcnModel.ugdcnResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Jalanidhi - New UGD Connection',
      description: 'API to verify Jalanidhi - New UGD Connection.',
      operationId: 'ugdcn',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
