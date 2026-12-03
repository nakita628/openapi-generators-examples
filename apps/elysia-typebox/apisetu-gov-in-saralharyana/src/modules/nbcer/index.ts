import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { NbcerModel } from './model'

export const nbcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/nbcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: NbcerModel.nbcerBody,
    response: {
      200: t.Void(),
      400: NbcerModel.nbcerResponse400,
      401: NbcerModel.nbcerResponse401,
      404: NbcerModel.nbcerResponse404,
      500: NbcerModel.nbcerResponse500,
      502: NbcerModel.nbcerResponse502,
      503: NbcerModel.nbcerResponse503,
      504: NbcerModel.nbcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'NAC/Birth/Death Certificate',
      description: 'API to verify NAC/Birth/Death Certificate.',
      operationId: 'nbcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
