import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { DelcsModel } from './model'

export const delcs = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/delcs/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: DelcsModel.delcsBody,
    response: {
      200: t.Void(),
      400: DelcsModel.delcsResponse400,
      401: DelcsModel.delcsResponse401,
      404: DelcsModel.delcsResponse404,
      500: DelcsModel.delcsResponse500,
      502: DelcsModel.delcsResponse502,
      503: DelcsModel.delcsResponse503,
      504: DelcsModel.delcsResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Dealer License',
      description: 'API to verify Dealer License.',
      operationId: 'delcs',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
