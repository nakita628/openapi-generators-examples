import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { CtcerModel } from './model'

export const ctcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/ctcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CtcerModel.ctcerBody,
    response: {
      200: t.Void(),
      400: CtcerModel.ctcerResponse400,
      401: CtcerModel.ctcerResponse401,
      404: CtcerModel.ctcerResponse404,
      500: CtcerModel.ctcerResponse500,
      502: CtcerModel.ctcerResponse502,
      503: CtcerModel.ctcerResponse503,
      504: CtcerModel.ctcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Caste Certificate',
      description: 'API to verify Caste Certificate.',
      operationId: 'ctcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
