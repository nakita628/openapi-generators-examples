import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { NctscModel } from './model'

export const nctsc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/nctsc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: NctscModel.nctscBody,
    response: {
      200: t.Void(),
      400: NctscModel.nctscResponse400,
      401: NctscModel.nctscResponse401,
      404: NctscModel.nctscResponse404,
      500: NctscModel.nctscResponse500,
      502: NctscModel.nctscResponse502,
      503: NctscModel.nctscResponse503,
      504: NctscModel.nctscResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'NCHMCT Skill Certificate (XII)',
      description: 'API to verify NCHMCT Skill Certificate (XII).',
      operationId: 'nctsc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
