import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PsnocModel } from './model'

export const psnoc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/psnoc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PsnocModel.psnocBody,
    response: {
      200: t.Void(),
      400: PsnocModel.psnocResponse400,
      401: PsnocModel.psnocResponse401,
      404: PsnocModel.psnocResponse404,
      500: PsnocModel.psnocResponse500,
      502: PsnocModel.psnocResponse502,
      503: PsnocModel.psnocResponse503,
      504: PsnocModel.psnocResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'NOC for New Power Supply',
      description: 'API to verify NOC for New Power Supply.',
      operationId: 'psnoc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
