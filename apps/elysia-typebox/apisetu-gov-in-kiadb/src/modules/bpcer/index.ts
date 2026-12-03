import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { BpcerModel } from './model'

export const bpcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/bpcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: BpcerModel.bpcerBody,
    response: {
      200: t.Void(),
      400: BpcerModel.bpcerResponse400,
      401: BpcerModel.bpcerResponse401,
      404: BpcerModel.bpcerResponse404,
      500: BpcerModel.bpcerResponse500,
      502: BpcerModel.bpcerResponse502,
      503: BpcerModel.bpcerResponse503,
      504: BpcerModel.bpcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Building Plan',
      description: 'API to verify Building Plan.',
      operationId: 'bpcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
