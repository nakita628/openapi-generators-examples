import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { LpgsvModel } from './model'

export const lpgsv = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/lpgsv/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: LpgsvModel.lpgsvBody,
    response: {
      200: t.Void(),
      400: LpgsvModel.lpgsvResponse400,
      401: LpgsvModel.lpgsvResponse401,
      404: LpgsvModel.lpgsvResponse404,
      500: LpgsvModel.lpgsvResponse500,
      502: LpgsvModel.lpgsvResponse502,
      503: LpgsvModel.lpgsvResponse503,
      504: LpgsvModel.lpgsvResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'LPG Subscription Voucher',
      description: 'API to verify LPG Subscription Voucher.',
      operationId: 'lpgsv',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
