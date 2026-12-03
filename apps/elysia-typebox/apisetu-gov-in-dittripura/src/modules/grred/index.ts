import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { GrredModel } from './model'

export const grred = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/grred/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: GrredModel.grredBody,
    response: {
      200: t.Void(),
      400: GrredModel.grredResponse400,
      401: GrredModel.grredResponse401,
      404: GrredModel.grredResponse404,
      500: GrredModel.grredResponse500,
      502: GrredModel.grredResponse502,
      503: GrredModel.grredResponse503,
      504: GrredModel.grredResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Grievance Redressal/ Registration',
      description: 'API to verify Grievance Redressal/ Registration.',
      operationId: 'grred',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
