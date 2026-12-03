import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { TpcerModel } from './model'

export const tpcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/tpcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: TpcerModel.tpcerBody,
    response: {
      200: t.Void(),
      400: TpcerModel.tpcerResponse400,
      401: TpcerModel.tpcerResponse401,
      404: TpcerModel.tpcerResponse404,
      500: TpcerModel.tpcerResponse500,
      502: TpcerModel.tpcerResponse502,
      503: TpcerModel.tpcerResponse503,
      504: TpcerModel.tpcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Permission/ Certificate for Transportation (Petroleum Products, Water etc.)',
      description:
        'API to verify Permission/ Certificate for Transportation (Petroleum Products, Water etc.).',
      operationId: 'tpcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
