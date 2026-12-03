import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SvcerModel } from './model'

export const svcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/svcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SvcerModel.svcerBody,
    response: {
      200: t.Void(),
      400: SvcerModel.svcerResponse400,
      401: SvcerModel.svcerResponse401,
      404: SvcerModel.svcerResponse404,
      500: SvcerModel.svcerResponse500,
      502: SvcerModel.svcerResponse502,
      503: SvcerModel.svcerResponse503,
      504: SvcerModel.svcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Class X Provisional Certificate',
      description: 'API to verify Class X Provisional Certificate.',
      operationId: 'svcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
