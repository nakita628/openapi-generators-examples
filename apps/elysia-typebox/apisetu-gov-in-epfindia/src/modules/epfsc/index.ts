import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { EpfscModel } from './model'

export const epfsc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/epfsc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: EpfscModel.epfscBody,
    response: {
      200: t.Void(),
      400: EpfscModel.epfscResponse400,
      401: EpfscModel.epfscResponse401,
      404: EpfscModel.epfscResponse404,
      500: EpfscModel.epfscResponse500,
      502: EpfscModel.epfscResponse502,
      503: EpfscModel.epfscResponse503,
      504: EpfscModel.epfscResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Scheme Certificate',
      description: 'API to verify Scheme Certificate.',
      operationId: 'epfsc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
