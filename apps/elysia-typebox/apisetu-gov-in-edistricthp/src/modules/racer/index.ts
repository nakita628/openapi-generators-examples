import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { RacerModel } from './model'

export const racer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/racer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: RacerModel.racerBody,
    response: {
      200: t.Void(),
      400: RacerModel.racerResponse400,
      401: RacerModel.racerResponse401,
      404: RacerModel.racerResponse404,
      500: RacerModel.racerResponse500,
      502: RacerModel.racerResponse502,
      503: RacerModel.racerResponse503,
      504: RacerModel.racerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Rural Area Certificate',
      description: 'API to verify Rural Area Certificate.',
      operationId: 'racer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
