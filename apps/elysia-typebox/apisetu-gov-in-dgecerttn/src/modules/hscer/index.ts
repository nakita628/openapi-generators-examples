import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { HscerModel } from './model'

export const hscer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/hscer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: HscerModel.hscerBody,
    response: {
      200: t.Void(),
      400: HscerModel.hscerResponse400,
      401: HscerModel.hscerResponse401,
      404: HscerModel.hscerResponse404,
      500: HscerModel.hscerResponse500,
      502: HscerModel.hscerResponse502,
      503: HscerModel.hscerResponse503,
      504: HscerModel.hscerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Class XII Marksheet',
      description: 'API to verify Class XII Marksheet.',
      operationId: 'hscer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
