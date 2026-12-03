import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { HvcerModel } from './model'

export const hvcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/hvcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: HvcerModel.hvcerBody,
    response: {
      200: t.Void(),
      400: HvcerModel.hvcerResponse400,
      401: HvcerModel.hvcerResponse401,
      404: HvcerModel.hvcerResponse404,
      500: HvcerModel.hvcerResponse500,
      502: HvcerModel.hvcerResponse502,
      503: HvcerModel.hvcerResponse503,
      504: HvcerModel.hvcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Class XII Provisional Certificate',
      description: 'API to verify Class XII Provisional Certificate.',
      operationId: 'hvcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
