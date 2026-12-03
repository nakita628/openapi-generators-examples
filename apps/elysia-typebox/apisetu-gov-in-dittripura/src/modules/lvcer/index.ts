import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { LvcerModel } from './model'

export const lvcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/lvcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: LvcerModel.lvcerBody,
    response: {
      200: t.Void(),
      400: LvcerModel.lvcerResponse400,
      401: LvcerModel.lvcerResponse401,
      404: LvcerModel.lvcerResponse404,
      500: LvcerModel.lvcerResponse500,
      502: LvcerModel.lvcerResponse502,
      503: LvcerModel.lvcerResponse503,
      504: LvcerModel.lvcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Land Valuation/ Holding/ Record Certificate',
      description: 'API to verify Land Valuation/ Holding/ Record Certificate.',
      operationId: 'lvcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
