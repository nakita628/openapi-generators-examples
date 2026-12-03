import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PvcerModel } from './model'

export const pvcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/pvcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PvcerModel.pvcerBody,
    response: {
      200: t.Void(),
      400: PvcerModel.pvcerResponse400,
      401: PvcerModel.pvcerResponse401,
      404: PvcerModel.pvcerResponse404,
      500: PvcerModel.pvcerResponse500,
      502: PvcerModel.pvcerResponse502,
      503: PvcerModel.pvcerResponse503,
      504: PvcerModel.pvcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Provisional Certificate',
      description: 'API to verify Provisional Certificate.',
      operationId: 'pvcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
