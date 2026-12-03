import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { HpcerModel } from './model'

export const hpcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/hpcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: HpcerModel.hpcerBody,
    response: {
      200: t.Void(),
      400: HpcerModel.hpcerResponse400,
      401: HpcerModel.hpcerResponse401,
      404: HpcerModel.hpcerResponse404,
      500: HpcerModel.hpcerResponse500,
      502: HpcerModel.hpcerResponse502,
      503: HpcerModel.hpcerResponse503,
      504: HpcerModel.hpcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Class XII Passing Certificate',
      description: 'API to verify Class XII Passing Certificate.',
      operationId: 'hpcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
