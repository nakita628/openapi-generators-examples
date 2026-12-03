import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { FfcerModel } from './model'

export const ffcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/ffcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: FfcerModel.ffcerBody,
    response: {
      200: t.Void(),
      400: FfcerModel.ffcerResponse400,
      401: FfcerModel.ffcerResponse401,
      404: FfcerModel.ffcerResponse404,
      500: FfcerModel.ffcerResponse500,
      502: FfcerModel.ffcerResponse502,
      503: FfcerModel.ffcerResponse503,
      504: FfcerModel.ffcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Freedom Fighter Certificate',
      description: 'API to verify Freedom Fighter Certificate.',
      operationId: 'ffcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
