import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SktscModel } from './model'

export const sktsc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/sktsc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SktscModel.sktscBody,
    response: {
      200: t.Void(),
      400: SktscModel.sktscResponse400,
      401: SktscModel.sktscResponse401,
      404: SktscModel.sktscResponse404,
      500: SktscModel.sktscResponse500,
      502: SktscModel.sktscResponse502,
      503: SktscModel.sktscResponse503,
      504: SktscModel.sktscResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Skill Certificate (XII)',
      description: 'API to verify Skill Certificate (XII).',
      operationId: 'sktsc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
