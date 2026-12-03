import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SicerModel } from './model'

export const sicer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/sicer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SicerModel.sicerBody,
    response: {
      200: t.Void(),
      400: SicerModel.sicerResponse400,
      401: SicerModel.sicerResponse401,
      404: SicerModel.sicerResponse404,
      500: SicerModel.sicerResponse500,
      502: SicerModel.sicerResponse502,
      503: SicerModel.sicerResponse503,
      504: SicerModel.sicerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Sanction Letter/ Certificate',
      description: 'API to verify Sanction Letter/ Certificate.',
      operationId: 'sicer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
