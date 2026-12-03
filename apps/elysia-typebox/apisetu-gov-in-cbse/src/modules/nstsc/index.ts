import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { NstscModel } from './model'

export const nstsc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/nstsc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: NstscModel.nstscBody,
    response: {
      200: t.Void(),
      400: NstscModel.nstscResponse400,
      401: NstscModel.nstscResponse401,
      404: NstscModel.nstscResponse404,
      500: NstscModel.nstscResponse500,
      502: NstscModel.nstscResponse502,
      503: NstscModel.nstscResponse503,
      504: NstscModel.nstscResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'NSE Skill Certificate (XII)',
      description: 'API to verify NSE Skill Certificate (XII).',
      operationId: 'nstsc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
