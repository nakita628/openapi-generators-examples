import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PrcptModel } from './model'

export const prcpt = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/prcpt/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PrcptModel.prcptBody,
    response: {
      200: t.Void(),
      400: PrcptModel.prcptResponse400,
      401: PrcptModel.prcptResponse401,
      404: PrcptModel.prcptResponse404,
      500: PrcptModel.prcptResponse500,
      502: PrcptModel.prcptResponse502,
      503: PrcptModel.prcptResponse503,
      504: PrcptModel.prcptResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Premium Receipt',
      description: 'API to verify Premium Receipt.',
      operationId: 'prcpt',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
