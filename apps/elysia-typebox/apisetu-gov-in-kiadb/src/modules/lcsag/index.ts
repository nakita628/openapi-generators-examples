import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { LcsagModel } from './model'

export const lcsag = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/lcsag/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: LcsagModel.lcsagBody,
    response: {
      200: t.Void(),
      400: LcsagModel.lcsagResponse400,
      401: LcsagModel.lcsagResponse401,
      404: LcsagModel.lcsagResponse404,
      500: LcsagModel.lcsagResponse500,
      502: LcsagModel.lcsagResponse502,
      503: LcsagModel.lcsagResponse503,
      504: LcsagModel.lcsagResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Lease cum Sale Agreement',
      description: 'API to verify Lease cum Sale Agreement.',
      operationId: 'lcsag',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
