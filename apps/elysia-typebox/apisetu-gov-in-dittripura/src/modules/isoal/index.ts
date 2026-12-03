import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { IsoalModel } from './model'

export const isoal = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/isoal/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: IsoalModel.isoalBody,
    response: {
      200: t.Void(),
      400: IsoalModel.isoalResponse400,
      401: IsoalModel.isoalResponse401,
      404: IsoalModel.isoalResponse404,
      500: IsoalModel.isoalResponse500,
      502: IsoalModel.isoalResponse502,
      503: IsoalModel.isoalResponse503,
      504: IsoalModel.isoalResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Issue of Arm Licence',
      description: 'API to verify Issue of Arm Licence.',
      operationId: 'isoal',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
