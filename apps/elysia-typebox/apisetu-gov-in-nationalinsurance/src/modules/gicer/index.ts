import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { GicerModel } from './model'

export const gicer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/gicer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: GicerModel.gicerBody,
    response: {
      200: t.Void(),
      400: GicerModel.gicerResponse400,
      401: GicerModel.gicerResponse401,
      404: GicerModel.gicerResponse404,
      500: GicerModel.gicerResponse500,
      502: GicerModel.gicerResponse502,
      503: GicerModel.gicerResponse503,
      504: GicerModel.gicerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Insurance Policy - Group',
      description: 'API to verify Insurance Policy - Group.',
      operationId: 'gicer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
