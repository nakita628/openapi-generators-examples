import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { NrcerModel } from './model'

export const nrcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/nrcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: NrcerModel.nrcerBody,
    response: {
      200: t.Void(),
      400: NrcerModel.nrcerResponse400,
      401: NrcerModel.nrcerResponse401,
      404: NrcerModel.nrcerResponse404,
      500: NrcerModel.nrcerResponse500,
      502: NrcerModel.nrcerResponse502,
      503: NrcerModel.nrcerResponse503,
      504: NrcerModel.nrcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Non-Remarriage Certificate',
      description: 'API to verify Non-Remarriage Certificate.',
      operationId: 'nrcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
