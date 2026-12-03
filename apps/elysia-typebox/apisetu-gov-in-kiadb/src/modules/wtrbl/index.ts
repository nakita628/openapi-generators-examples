import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { WtrblModel } from './model'

export const wtrbl = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/wtrbl/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: WtrblModel.wtrblBody,
    response: {
      200: t.Void(),
      400: WtrblModel.wtrblResponse400,
      401: WtrblModel.wtrblResponse401,
      404: WtrblModel.wtrblResponse404,
      500: WtrblModel.wtrblResponse500,
      502: WtrblModel.wtrblResponse502,
      503: WtrblModel.wtrblResponse503,
      504: WtrblModel.wtrblResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Water Bill/ Connection',
      description: 'API to verify Water Bill/ Connection.',
      operationId: 'wtrbl',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
