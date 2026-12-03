import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { DpicrModel } from './model'

export const dpicr = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/dpicr/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: DpicrModel.dpicrBody,
    response: {
      200: t.Void(),
      400: DpicrModel.dpicrResponse400,
      401: DpicrModel.dpicrResponse401,
      404: DpicrModel.dpicrResponse404,
      500: DpicrModel.dpicrResponse500,
      502: DpicrModel.dpicrResponse502,
      503: DpicrModel.dpicrResponse503,
      504: DpicrModel.dpicrResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Disabled Person Identity Card/ Certificate',
      description: 'API to verify Disabled Person Identity Card/ Certificate.',
      operationId: 'dpicr',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
