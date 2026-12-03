import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { ErcerModel } from './model'

export const ercer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/ercer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ErcerModel.ercerBody,
    response: {
      200: t.Void(),
      400: ErcerModel.ercerResponse400,
      401: ErcerModel.ercerResponse401,
      404: ErcerModel.ercerResponse404,
      500: ErcerModel.ercerResponse500,
      502: ErcerModel.ercerResponse502,
      503: ErcerModel.ercerResponse503,
      504: ErcerModel.ercerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Registration Certificate of Establishment Employing Contract Labour',
      description:
        'API to verify Registration Certificate of Establishment Employing Contract Labour.',
      operationId: 'ercer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
