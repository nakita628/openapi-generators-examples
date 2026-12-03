import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SkhscModel } from './model'

export const skhsc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/skhsc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SkhscModel.skhscBody,
    response: {
      200: t.Void(),
      400: SkhscModel.skhscResponse400,
      401: SkhscModel.skhscResponse401,
      404: SkhscModel.skhscResponse404,
      500: SkhscModel.skhscResponse500,
      502: SkhscModel.skhscResponse502,
      503: SkhscModel.skhscResponse503,
      504: SkhscModel.skhscResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Skill Certificate (X)',
      description: 'API to verify Skill Certificate (X).',
      operationId: 'skhsc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
