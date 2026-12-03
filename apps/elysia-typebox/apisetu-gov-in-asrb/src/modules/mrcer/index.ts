import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { MrcerModel } from './model'

export const mrcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/mrcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: MrcerModel.mrcerBody,
    response: {
      200: t.Void(),
      400: MrcerModel.mrcerResponse400,
      401: MrcerModel.mrcerResponse401,
      404: MrcerModel.mrcerResponse404,
      500: MrcerModel.mrcerResponse500,
      502: MrcerModel.mrcerResponse502,
      503: MrcerModel.mrcerResponse503,
      504: MrcerModel.mrcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Merit Certificate',
      description: 'API to verify Merit Certificate.',
      operationId: 'mrcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
