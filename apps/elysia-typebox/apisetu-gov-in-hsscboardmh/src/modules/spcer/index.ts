import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SpcerModel } from './model'

export const spcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/spcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SpcerModel.spcerBody,
    response: {
      200: t.Void(),
      400: SpcerModel.spcerResponse400,
      401: SpcerModel.spcerResponse401,
      404: SpcerModel.spcerResponse404,
      500: SpcerModel.spcerResponse500,
      502: SpcerModel.spcerResponse502,
      503: SpcerModel.spcerResponse503,
      504: SpcerModel.spcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Class X Passing Certificate',
      description: 'API to verify Class X Passing Certificate.',
      operationId: 'spcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
