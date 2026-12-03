import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { DpcerModel } from './model'

export const dpcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/dpcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: DpcerModel.dpcerBody,
    response: {
      200: t.Void(),
      400: DpcerModel.dpcerResponse400,
      401: DpcerModel.dpcerResponse401,
      404: DpcerModel.dpcerResponse404,
      500: DpcerModel.dpcerResponse500,
      502: DpcerModel.dpcerResponse502,
      503: DpcerModel.dpcerResponse503,
      504: DpcerModel.dpcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Dependency Certificate',
      description: 'API to verify Dependency Certificate.',
      operationId: 'dpcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
