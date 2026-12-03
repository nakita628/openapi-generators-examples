import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { CoprgModel } from './model'

export const coprg = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/coprg/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: CoprgModel.coprgBody,
    response: {
      200: t.Void(),
      400: CoprgModel.coprgResponse400,
      401: CoprgModel.coprgResponse401,
      404: CoprgModel.coprgResponse404,
      500: CoprgModel.coprgResponse500,
      502: CoprgModel.coprgResponse502,
      503: CoprgModel.coprgResponse503,
      504: CoprgModel.coprgResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Copy of Pariwar Register',
      description: 'API to verify Copy of Pariwar Register.',
      operationId: 'coprg',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
