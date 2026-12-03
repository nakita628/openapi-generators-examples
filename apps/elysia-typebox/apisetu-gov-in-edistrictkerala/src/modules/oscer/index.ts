import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { OscerModel } from './model'

export const oscer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/oscer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: OscerModel.oscerBody,
    response: {
      200: t.Void(),
      400: OscerModel.oscerResponse400,
      401: OscerModel.oscerResponse401,
      404: OscerModel.oscerResponse404,
      500: OscerModel.oscerResponse500,
      502: OscerModel.oscerResponse502,
      503: OscerModel.oscerResponse503,
      504: OscerModel.oscerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'One and the Same Certificate',
      description: 'API to verify One and the Same Certificate.',
      operationId: 'oscer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
