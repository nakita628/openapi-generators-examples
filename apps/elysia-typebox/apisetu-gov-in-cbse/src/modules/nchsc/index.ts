import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { NchscModel } from './model'

export const nchsc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/nchsc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: NchscModel.nchscBody,
    response: {
      200: t.Void(),
      400: NchscModel.nchscResponse400,
      401: NchscModel.nchscResponse401,
      404: NchscModel.nchscResponse404,
      500: NchscModel.nchscResponse500,
      502: NchscModel.nchscResponse502,
      503: NchscModel.nchscResponse503,
      504: NchscModel.nchscResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'NCHMCT Skill Certificate (X)',
      description: 'API to verify NCHMCT Skill Certificate (X).',
      operationId: 'nchsc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
