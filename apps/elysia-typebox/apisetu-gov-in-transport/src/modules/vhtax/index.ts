import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { VhtaxModel } from './model'

export const vhtax = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/vhtax/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: VhtaxModel.vhtaxBody,
    response: {
      200: t.Void(),
      400: VhtaxModel.vhtaxResponse400,
      401: VhtaxModel.vhtaxResponse401,
      404: VhtaxModel.vhtaxResponse404,
      500: VhtaxModel.vhtaxResponse500,
      502: VhtaxModel.vhtaxResponse502,
      503: VhtaxModel.vhtaxResponse503,
      504: VhtaxModel.vhtaxResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Vehicle Tax Receipt',
      description: 'API to verify Vehicle Tax Receipt.',
      operationId: 'vhtax',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
