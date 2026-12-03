import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SocerModel } from './model'

export const socer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/socer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SocerModel.socerBody,
    response: {
      200: t.Void(),
      400: SocerModel.socerResponse400,
      401: SocerModel.socerResponse401,
      404: SocerModel.socerResponse404,
      500: SocerModel.socerResponse500,
      502: SocerModel.socerResponse502,
      503: SocerModel.socerResponse503,
      504: SocerModel.socerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Educational/ Exam Registration Certificate',
      description: 'API to verify Educational/ Exam Registration Certificate.',
      operationId: 'socer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
