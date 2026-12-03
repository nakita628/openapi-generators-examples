import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { RvcerModel } from './model'

export const rvcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/rvcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RvcerModel.rvcerBody,
    response: {
      200: t.Void(),
      400: RvcerModel.rvcerResponse400,
      401: RvcerModel.rvcerResponse401,
      404: RvcerModel.rvcerResponse404,
      500: RvcerModel.rvcerResponse500,
      502: RvcerModel.rvcerResponse502,
      503: RvcerModel.rvcerResponse503,
      504: RvcerModel.rvcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Registration of Vehicles',
      description: 'API to verify Registration of Vehicles.',
      operationId: 'rvcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
