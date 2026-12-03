import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SscerModel } from './model'

export const sscer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/sscer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SscerModel.sscerBody,
    response: {
      200: t.Void(),
      400: SscerModel.sscerResponse400,
      401: SscerModel.sscerResponse401,
      404: SscerModel.sscerResponse404,
      500: SscerModel.sscerResponse500,
      502: SscerModel.sscerResponse502,
      503: SscerModel.sscerResponse503,
      504: SscerModel.sscerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Class X Marksheet',
      description: 'API to verify Class X Marksheet.',
      operationId: 'sscer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
