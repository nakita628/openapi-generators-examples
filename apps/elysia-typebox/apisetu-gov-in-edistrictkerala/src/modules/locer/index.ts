import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { LocerModel } from './model'

export const locer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/locer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: LocerModel.locerBody,
    response: {
      200: t.Void(),
      400: LocerModel.locerResponse400,
      401: LocerModel.locerResponse401,
      404: LocerModel.locerResponse404,
      500: LocerModel.locerResponse500,
      502: LocerModel.locerResponse502,
      503: LocerModel.locerResponse503,
      504: LocerModel.locerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Location Certificate',
      description: 'API to verify Location Certificate.',
      operationId: 'locer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
