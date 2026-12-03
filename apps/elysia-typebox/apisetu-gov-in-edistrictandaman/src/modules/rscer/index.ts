import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { RscerModel } from './model'

export const rscer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/rscer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RscerModel.rscerBody,
    response: {
      200: t.Void(),
      400: RscerModel.rscerResponse400,
      401: RscerModel.rscerResponse401,
      404: RscerModel.rscerResponse404,
      500: RscerModel.rscerResponse500,
      502: RscerModel.rscerResponse502,
      503: RscerModel.rscerResponse503,
      504: RscerModel.rscerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Residence Certificate',
      description: 'API to verify Residence Certificate.',
      operationId: 'rscer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
