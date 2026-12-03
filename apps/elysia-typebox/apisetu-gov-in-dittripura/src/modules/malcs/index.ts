import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { MalcsModel } from './model'

export const malcs = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/malcs/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: MalcsModel.malcsBody,
    response: {
      200: t.Void(),
      400: MalcsModel.malcsResponse400,
      401: MalcsModel.malcsResponse401,
      404: MalcsModel.malcsResponse404,
      500: MalcsModel.malcsResponse500,
      502: MalcsModel.malcsResponse502,
      503: MalcsModel.malcsResponse503,
      504: MalcsModel.malcsResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Manufacturer License',
      description: 'API to verify Manufacturer License.',
      operationId: 'malcs',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
