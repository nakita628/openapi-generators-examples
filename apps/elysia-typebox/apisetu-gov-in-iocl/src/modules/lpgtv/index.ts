import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { LpgtvModel } from './model'

export const lpgtv = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/lpgtv/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: LpgtvModel.lpgtvBody,
    response: {
      200: t.Void(),
      400: LpgtvModel.lpgtvResponse400,
      401: LpgtvModel.lpgtvResponse401,
      404: LpgtvModel.lpgtvResponse404,
      500: LpgtvModel.lpgtvResponse500,
      502: LpgtvModel.lpgtvResponse502,
      503: LpgtvModel.lpgtvResponse503,
      504: LpgtvModel.lpgtvResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Termination Voucher',
      description: 'API to verify Termination Voucher.',
      operationId: 'lpgtv',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
