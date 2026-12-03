import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { EscerModel } from './model'

export const escer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/escer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: EscerModel.escerBody,
    response: {
      200: t.Void(),
      400: EscerModel.escerResponse400,
      401: EscerModel.escerResponse401,
      404: EscerModel.escerResponse404,
      500: EscerModel.escerResponse500,
      502: EscerModel.escerResponse502,
      503: EscerModel.escerResponse503,
      504: EscerModel.escerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Executive Skill Enhancement Certificate',
      description: 'API to verify Executive Skill Enhancement Certificate.',
      operationId: 'escer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
