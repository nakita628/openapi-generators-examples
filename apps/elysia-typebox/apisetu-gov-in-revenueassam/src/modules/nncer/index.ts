import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { NncerModel } from './model'

export const nncer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/nncer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: NncerModel.nncerBody,
    response: {
      200: t.Void(),
      400: NncerModel.nncerResponse400,
      401: NncerModel.nncerResponse401,
      404: NncerModel.nncerResponse404,
      500: NncerModel.nncerResponse500,
      502: NncerModel.nncerResponse502,
      503: NncerModel.nncerResponse503,
      504: NncerModel.nncerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Non-Encumbrance Certificate',
      description: 'API to verify Non-Encumbrance Certificate.',
      operationId: 'nncer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
