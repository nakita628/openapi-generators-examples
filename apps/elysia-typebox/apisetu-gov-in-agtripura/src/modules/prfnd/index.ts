import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PrfndModel } from './model'

export const prfnd = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/prfnd/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PrfndModel.prfndBody,
    response: {
      200: t.Void(),
      400: PrfndModel.prfndResponse400,
      401: PrfndModel.prfndResponse401,
      404: PrfndModel.prfndResponse404,
      500: PrfndModel.prfndResponse500,
      502: PrfndModel.prfndResponse502,
      503: PrfndModel.prfndResponse503,
      504: PrfndModel.prfndResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Provident Fund',
      description: 'API to verify Provident Fund.',
      operationId: 'prfnd',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
