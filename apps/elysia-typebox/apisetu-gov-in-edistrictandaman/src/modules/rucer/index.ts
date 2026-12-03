import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { RucerModel } from './model'

export const rucer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/rucer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RucerModel.rucerBody,
    response: {
      200: t.Void(),
      400: RucerModel.rucerResponse400,
      401: RucerModel.rucerResponse401,
      404: RucerModel.rucerResponse404,
      500: RucerModel.rucerResponse500,
      502: RucerModel.rucerResponse502,
      503: RucerModel.rucerResponse503,
      504: RucerModel.rucerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Regional Language(s) Certificate',
      description: 'API to verify Regional Language(s) Certificate.',
      operationId: 'rucer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
