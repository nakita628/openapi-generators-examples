import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { CncerModel } from './model'

export const cncer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/cncer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CncerModel.cncerBody,
    response: {
      200: t.Void(),
      400: CncerModel.cncerResponse400,
      401: CncerModel.cncerResponse401,
      404: CncerModel.cncerResponse404,
      500: CncerModel.cncerResponse500,
      502: CncerModel.cncerResponse502,
      503: CncerModel.cncerResponse503,
      504: CncerModel.cncerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Conversion Certificate',
      description: 'API to verify Conversion Certificate.',
      operationId: 'cncer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
